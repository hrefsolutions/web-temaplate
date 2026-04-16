/* eslint-disable react-hooks/rules-of-hooks */
import React from "react";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMapEvent,
} from "react-leaflet";
import { Icon } from "leaflet";
import "leaflet/dist/leaflet.css";
import { toArray } from "../../../shared/functions";
import Link from "next/link";

/**
 * @constant DEFAULT_MARKER_ICON
 * @description contiene el icon por default del marcador
 */
const DEFAULT_MARKER_ICON = new Icon({
  iconUrl: "/img/marker-icon.png",
  iconSize: [32, 32],
});

/**
 * @constant CENTER_MAP_DEFAULT
 * @description centro por default en CABA
 */
const CENTER_MAP_DEFAULT = [-34.585483, -58.424527];

/**
 * Representa un marcador en el mapa.
 * @typedef {Object} Markers
 * @property {number} lat - La latitud del marcador.
 * @property {number} lng - La longitud del marcador.
 * @property {string} [description] - La descripción del marcador, se muestra cuando se hace clic en él.
 */

/**
 * Las propiedades del componente MapNotImport.
 * @typedef {Object} MapProps
 * @property {Markers[]} markers - La lista de marcadores que se mostrarán en el mapa.
 * @property {number} [zoom=16] - El nivel de zoom del mapa. Valor por defecto: 16.
 * @property {number[]} [defaultCenter] - La posición central del mapa si no se especifica un centro. Si se proporciona, este reemplaza a `lat` y `lng`.
 * @property {Object} [className] - Las clases CSS para el contenedor del mapa.
 * @property {string} [className.root] - La clase CSS para el contenedor principal del mapa.
 * @property {string} [className.container] - La clase CSS para el contenedor del mapa.
 * @property {function} [onClick] - funcion onClick del mapa que retorn lat: number y lng: number
 * @property {boolean} [hideScrollWheelZoom] - desactiva el zoom scroll
 */

/**
 * Muestra un mapa con un marcador en la ubicación especificada.
 *
 * @param {MapProps} props - Las propiedades del componente.
 * @returns {JSX.Element} El componente del mapa renderizado.
 */
const MapNotImport = (props) => {
  const [position, setPosition] = React.useState(); // posee lat: number y lng: number
  const HIDE_SCROLL_WHEEL_ZOOM = props.hideScrollWheelZoom ?? false;

  const ConstChagePropertyLocation = () => {
    if (props.onClick) {
      const map = useMapEvent({
        click: (evt) => {
          props.onClick &&
            props.onClick({ lat: evt.latlng.lat, lng: evt.latlng.lng });
          setPosition(evt.latlng);
          map.flyTo(evt.latlng, 18);
        },
      });
      return position === undefined ? null : (
        <Marker
          position={{ lat: position.lat, lng: position.lng }}
          icon={DEFAULT_MARKER_ICON}
        />
      );
    }
    return null;
  };

  return (
    <div className={props.className?.root}>
      <MapContainer
        center={!props.defaultCenter ? CENTER_MAP_DEFAULT : props.defaultCenter}
        zoom={props.zoom ?? 14}
        markerZoomAnimation={false}
        zoomControl={false}
        scrollWheelZoom={HIDE_SCROLL_WHEEL_ZOOM}
        className={props.className?.container}
      >
        {props.onClick && <ConstChagePropertyLocation />}
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution={
            '© <a target="_blank" href="http://www.href.com.ar">HREF</a>'
          }
        />
        {toArray(props.markers).map((marker, index) => (
          <Marker
            key={index}
            position={[marker.lat, marker.lng]}
            icon={DEFAULT_MARKER_ICON}
          >
            {marker.description && (
              <Popup closeOnEscapeKey closeButton={false}>
                <Link href={marker.link} passHref>
                  <div style={{ cursor: "pointer" }}>
                    <img src={marker.img} alt="property-img" />
                    <p>{marker.description}</p>
                  </div>
                </Link>
              </Popup>
            )}
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapNotImport;
