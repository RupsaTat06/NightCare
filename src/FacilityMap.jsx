
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'

function FacilityMap({ facilities }) {
  
  return (
    <section className="map-section" id="map">

      <div className="section-heading">
        <h2>Find Healthcare Near You</h2>
        <p>Explore healthcare facilities around Kolkata.</p>
      </div>

      <div className="map-container">

        <MapContainer
          center={[22.5726, 88.3639]}
          zoom={13}
          scrollWheelZoom={true}
          style={{ height: '450px', width: '100%' }}
        >

          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {facilities.map(facility => {
            if (
              facility.latitude == null ||
              facility.longitude == null
            ) {
              return null
            }

            return (
              <CircleMarker
                key={facility.id}
                center={[facility.latitude, facility.longitude]}
                radius={9}
                pathOptions={{
                  color: '#7563A8',
                  fillColor: '#7563A8',
                  fillOpacity: 0.85
                }}
              >
                <Popup>
                  <strong>{facility.name}</strong>
                  <br />
                  {facility.category}
                  <br />
                  {facility.area || facility.address}
                </Popup>
              </CircleMarker>
            )
          })}

        </MapContainer>

      </div>

      <p className="map-disclaimer">
        Map markers show illustrative demo locations, not verified facility addresses.
      </p>

    </section>
  )
}

export default FacilityMap
