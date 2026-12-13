/* EDIT THIS FILE to change the places on the map.
   lon / lat : the pin. label : where the name sits, as [lon, lat], outside the country outline.
   hub: true marks the main office; every place with link: true gets a dashed line from it. */
const LOCATIONS = [
  { id: "delhi", name: "New Delhi", note: "Where I work", lon: 77.2, lat: 28.6, label: [82.4, 32.4], hub: true },
  { id: "srilanka", name: "Sri Lanka", note: "Office", lon: 80.6, lat: 7.4, label: [83, 8.6], link: true },
  /* The UK is far off the map, so its line runs to the edge, towards the north-west. */
  { id: "uk", name: "UK", note: "Office", lon: 68.3, lat: 33.3, label: [66.2, 35.4], link: true, offMap: true }
];
