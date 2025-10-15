import React from "react";
import Map, {Marker} from 'react-map-gl/mapbox';

export default function MapBox(props) {

    return (

        <Map
        mapboxAccessToken="pk.eyJ1IjoicGFuYXZrIiwiYSI6ImNtZnhuZTNlcDBjMTEycXB6cTZvNXNka3AifQ.bn0UCa4BwCyV_DVmbitrsg"
        initialViewState={{
            longitude: props.longitude,
            latitude: props.latitude,
            zoom: 14
        }}
        style={{width: 600, height: 400}}
        mapStyle="mapbox://styles/mapbox/streets-v9"

        onClick={props.createMarker}
        
        >
        
        {/* 4. Conditionally render the Marker if coordinates exist */}
        {props.marker && (
            <Marker 
            longitude={props.marker.longitude} 
            latitude={props.marker.latitude} 
            anchor="bottom"
            >
            <img src="/src/assets/pin.png" alt="Pin" style={{width: '30px'}} />
            
            </Marker>
        )}
        </Map>
    )

}