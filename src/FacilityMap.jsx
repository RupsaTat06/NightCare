
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet'

function FacilityMap({ facilities }) {
  const mapLocations = [
    {
      id: 1,
      latitude: 22.5726,
      longitude: 88.3639
    },
    {
      id: 2,
      latitude: 22.5755,
      longitude: 88.3655
    },
    {
      id: 3,
      latitude: 22.5685,
      longitude: 88.3700
    }
  ]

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
            const location = mapLocations.find(
              item => item.id === facility.id
            )

            if (!location) return null

            return (
              <CircleMarker
                key={facility.id}
                center={[location.latitude, location.longitude]}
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
                  {facility.openingStatus}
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
