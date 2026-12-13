// The chart code is already available on the page. Only the player needs D3 Geo.
import {
  geoArea, geoBounds, geoDistance, geoGraticule, geoInterpolate, geoOrthographic, geoPath,
  easeCubicInOut, easeSinInOut, interpolateZoom
} from "d3";

export const d3 = {
  geoArea, geoBounds, geoDistance, geoGraticule, geoInterpolate, geoOrthographic, geoPath,
  easeCubicInOut, easeSinInOut, interpolateZoom, select: window.d3.select
};
