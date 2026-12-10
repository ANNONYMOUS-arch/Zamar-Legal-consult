import {useState, useEffect, useCallback, useRef} from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useMapsLibrary,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import {MapPin, ExternalLink, Loader2, AlertCircle} from 'lucide-react';
import {FIRM_INFO} from '../data/firmData';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

interface ResolvedLocation {
  lat: number;
  lng: number;
  label: string;
  isExactStreetMatch: boolean;
}

function MapViewportContent() {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const [isSearching, setIsSearching] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const fetchedRef = useRef(false);
  const requestIdRef = useRef(0);

  const runPlaceLookup = useCallback(async () => {
    if (!placesLib) return;

    const requestId = ++requestIdRef.current;
    setIsSearching(true);
    setLookupError(null);

    try {
      const exactRes = await placesLib.Place.searchByText({
        textQuery: FIRM_INFO.address,
        fields: ['location', 'formattedAddress', 'displayName'],
        region: 'NG',
        maxResultCount: 1,
      });

      if (requestId !== requestIdRef.current) return;

      const exactPlace = exactRes.places?.[0];
      if (exactPlace?.location) {
        setResolved({
          lat: exactPlace.location.lat(),
          lng: exactPlace.location.lng(),
          label: exactPlace.formattedAddress || FIRM_INFO.address,
          isExactStreetMatch: true,
        });
        setIsSearching(false);
        return;
      }

      // Fallback lookup to Irrua, Edo State if street-level record is absent
      const cityRes = await placesLib.Place.searchByText({
        textQuery: 'Irrua, Edo State, Nigeria',
        fields: ['location', 'formattedAddress', 'displayName'],
        region: 'NG',
        maxResultCount: 1,
      });

      if (requestId !== requestIdRef.current) return;

      const cityPlace = cityRes.places?.[0];
      if (cityPlace?.location) {
        setResolved({
          lat: cityPlace.location.lat(),
          lng: cityPlace.location.lng(),
          label: `${FIRM_INFO.address} (Area view: Irrua, Edo State)`,
          isExactStreetMatch: false,
        });
      } else {
        setLookupError(
          'Map coordinates could not be resolved for this address.'
        );
      }
    } catch (err: unknown) {
      if (requestId !== requestIdRef.current) return;
      const msg = err instanceof Error ? err.message : String(err);
      if (
        msg.includes('RESOURCE_EXHAUSTED') ||
        msg.includes('429') ||
        msg.includes('OVER_QUERY_LIMIT') ||
        msg.includes('Quota')
      ) {
        window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
      }
      setLookupError(
        'Unable to load interactive map coordinates at this moment.'
      );
    } finally {
      if (requestId === requestIdRef.current) {
        setIsSearching(false);
      }
    }
  }, [placesLib]);

  useEffect(() => {
    if (!placesLib || fetchedRef.current) return;
    fetchedRef.current = true;
    void runPlaceLookup();
  }, [placesLib, runPlaceLookup]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <MapFallbackView message="The interactive map service could not be loaded. Use the Google Maps link below to view directions to our Irrua office." />
    );
  }

  if (isSearching || !placesLib) {
    return (
      <div className="flex h-[360px] w-full flex-col items-center justify-center bg-[#F3EFE6] p-6 text-center sm:h-[420px]">
        <Loader2
          className="h-7 w-7 animate-spin text-[#0E1B33]"
          aria-hidden="true"
        />
        <p className="mt-3 text-sm font-medium text-[#0E1B33]">
          Loading office location map...
        </p>
      </div>
    );
  }

  if (lookupError || !resolved) {
    return (
      <MapFallbackView
        message={
          lookupError ||
          'Location coordinates unavailable. Use the link below to open Google Maps.'
        }
        onRetry={() => {
          fetchedRef.current = false;
          void runPlaceLookup();
        }}
      />
    );
  }

  return (
    <div className="relative h-[360px] w-full sm:h-[420px]">
      <GoogleMap
        defaultCenter={{lat: resolved.lat, lng: resolved.lng}}
        defaultZoom={resolved.isExactStreetMatch ? 16 : 13}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="h-full w-full"
      >
        <AdvancedMarker
          ref={markerRef}
          position={{lat: resolved.lat, lng: resolved.lng}}
          title={FIRM_INFO.name}
          onClick={() => setInfoOpen(true)}
        >
          <Pin
            background="#0E1B33"
            borderColor="#C2A25E"
            glyphColor="#FAF8F4"
            scale={1.15}
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={270}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-left">
              <p className="font-display text-base font-semibold text-[#0E1B33]">
                {FIRM_INFO.name}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#374151]">
                {FIRM_INFO.address}
              </p>
              <a
                href={FIRM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#8D6E32] underline"
              >
                <span>Open directions</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

function MapFallbackView({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="flex h-[360px] w-full flex-col items-center justify-center bg-[#F3EFE6] p-6 text-center sm:h-[420px]">
      <AlertCircle className="h-7 w-7 text-[#8D6E32]" aria-hidden="true" />
      <p className="mt-3 font-display text-xl font-semibold text-[#0E1B33]">
        {FIRM_INFO.name}
      </p>
      <p className="mt-1 flex items-center gap-1.5 text-sm text-[#374151]">
        <MapPin className="h-4 w-4 shrink-0 text-[#8D6E32]" aria-hidden="true" />
        <span>{FIRM_INFO.address}</span>
      </p>
      <p className="mt-2 max-w-md text-xs leading-relaxed text-[#5C6470]">
        {message}
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <a
          href={FIRM_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#0E1B33] px-4 py-2 text-xs font-semibold text-white hover:bg-[#162849]"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[40px] items-center rounded-md border border-[#E4DFD5] bg-white px-4 py-2 text-xs font-semibold text-[#0E1B33] hover:bg-[#FAF8F4]"
          >
            Retry Map Lookup
          </button>
        )}
      </div>
    </div>
  );
}

export function OfficeLocationMap() {
  if (!MAPS_API_KEY) {
    return (
      <div className="overflow-hidden rounded-lg border border-[#E4DFD5] bg-white">
        <MapFallbackView message="Google Maps API key is not configured in this environment. You can still view directions directly in Google Maps." />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[#E4DFD5] bg-white">
      <APIProvider
        apiKey={MAPS_API_KEY}
        libraries={['places', 'marker']}
        language="en"
        region="NG"
      >
        <MapViewportContent />
      </APIProvider>
      <div className="flex flex-col justify-between gap-2 border-t border-[#E4DFD5] bg-[#FAF8F4] px-4 py-3 text-xs text-[#4B5563] sm:flex-row sm:items-center">
        <span>{FIRM_INFO.address}</span>
        <a
          href={FIRM_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#0E1B33] underline decoration-[#8D6E32] underline-offset-4 hover:text-[#8D6E32]"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
