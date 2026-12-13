/* EDIT THIS FILE to change the places on the map.
   lon / lat   : the pin (right-click a spot in Google Maps to copy "lat, lon")
   label       : where the name sits, also as [lon, lat]; keep it outside the country outline
   side        : "start" = text runs right from the label point, "end" = text runs left to it
   area        : optional outline whose dots light up; leave it out for a single city */
const LOCATIONS = [
  {
    id: "himachal", name: "Himachal Pradesh", note: "HPKVN",
    lon: 77.2, lat: 31.9, label: [82.2, 34.2], side: "start",
    area: [[75.6,32],[75.9,32.9],[76.8,33.2],[77.7,32.95],[78.4,32.6],[78.7,31.9],[78.75,31.3],[77.9,31.15],[77.7,30.8],[77.6,30.45],[77.1,30.6],[76.6,31.1],[76.3,31.4]]
  },
  {
    id: "uttarakhand", name: "Uttarakhand", note: "UKWDP",
    lon: 79.2, lat: 30.1, label: [83.2, 31.5], side: "start",
    area: [[77.7,30.8],[78,31.2],[78.9,31.3],[79.6,30.95],[80.2,30.6],[81,30.2],[80.5,29.9],[80.2,29.2],[80.05,28.85],[79.4,29],[78.9,29.4],[78.2,29.75],[77.7,30.25],[77.6,30.5]]
  },
  {
    id: "delhi", name: "Delhi", note: "B.A. degree",
    lon: 77.2, lat: 28.6, label: [71.4, 31.6], side: "end"
  }
];
