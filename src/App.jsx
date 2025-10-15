import './App.css'
import 'mapbox-gl/dist/mapbox-gl.css'

import Map, {Marker} from 'react-map-gl/mapbox';

import { useState , useEffect } from 'react';

import MapBox from './components/MapBox.jsx';

function App() {

  const [marker, setMarker] = useState(null);

  const createMarker = (event) => {
    const { lng, lat } = event.lngLat;
    setMarker({ longitude: lng, latitude: lat });
  }

  const [ipAddress, setIpAddress] = useState(null);
  const [longitude, setLongitude] = useState(null);
  const [latitude, setLatitude] = useState(null);

  // when the page loads
  useEffect(() => {
    console.log('page loaded');
    getIP();
  }, []);

  useEffect(() => {
    getCoordinates();
  }, [ipAddress])

  // fine. get the IP address of the user
  async function getIP() {
    try {
      // no token needed... use ipify
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      console.log("IP address: " + data.ip);
      setIpAddress(data.ip);

    } catch (error) {
      console.error('Error fetching IP address:', error);
    }
  }

  async function getCoordinates() {
    try {
      console.log("log getCord " + ipAddress);
      const response = await fetch('http://ip-api.com/json/' + ipAddress);
      const data = await response.json();
      console.log("Latitude: " + data.lat);
      console.log("Longitude: " + data.lon);
      setLatitude(data.lat);
      setLongitude(data.lon);
    } catch (error) {
      console.error('Error fetching coordinates:', error)
    }
  }

  return (
    <>

    <h1>Location: {marker ? `${marker.longitude}, ${marker.latitude}` : 'Click on the map to set a location'}</h1>

    {longitude && (
      <MapBox
        marker={marker}
        createMarker={createMarker}
        latitude={latitude}
        longitude={longitude}
      />
    )}

    {/* TODO: IP Geolocation API */}
    
  </>
  );
}

export default App
