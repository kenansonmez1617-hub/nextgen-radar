import { divIcon } from "leaflet";

// imleclerin icon larini olusturan fonksiyon

export const getIcon = (flight, isOpen) => {
  return divIcon({
    html: `<img src="/plane.png" alt="plane" style="width:30px;height:30px;transform:rotate(${flight.track}deg)" />`,
    iconSize: [30, 30],
    className: `${isOpen && "passive-marker"} ${isOpen === flight.id && "active-marker"}`,
  });
};

export const formatDate = (time) => {
  //deger yoksa null dondur
  if (!time || time === 0) return null;

  // saniye formatindaki veriyi milisaniye formatina cevir
  const formatted = new Date(time * 1000);

  //saat ve dakikayi dondur
  return formatted.toLocaleTimeString("tr", {
    hour: "2-digit",
    minute: "2-digit",
  });
};
