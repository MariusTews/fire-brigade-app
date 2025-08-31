export interface MarkerProperties {
  position: {
    lat: number;
    lng: number;
  };
  label: {
    color: string;
    text: string;
  };
  title: string;
  id: string;
  options: google.maps.MarkerOptions;
}
