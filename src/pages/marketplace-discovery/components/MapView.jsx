import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const MapView = ({ freelancers, onFreelancerSelect, selectedFreelancer }) => {
  const [mapCenter] = useState({ lat: 40.7128, lng: -74.0060 }); // New York City

  const locationClusters = [
    { id: 1, lat: 40.7128, lng: -74.0060, count: 15, city: 'New York', country: 'USA' },
    { id: 2, lat: 34.0522, lng: -118.2437, count: 12, city: 'Los Angeles', country: 'USA' },
    { id: 3, lat: 51.5074, lng: -0.1278, count: 8, city: 'London', country: 'UK' },
    { id: 4, lat: 48.8566, lng: 2.3522, count: 6, city: 'Paris', country: 'France' },
    { id: 5, lat: 52.5200, lng: 13.4050, count: 5, city: 'Berlin', country: 'Germany' },
    { id: 6, lat: 35.6762, lng: 139.6503, count: 9, city: 'Tokyo', country: 'Japan' },
    { id: 7, lat: -33.8688, lng: 151.2093, count: 7, city: 'Sydney', country: 'Australia' },
    { id: 8, lat: 43.6532, lng: -79.3832, count: 4, city: 'Toronto', country: 'Canada' }
  ];

  const [selectedCluster, setSelectedCluster] = useState(null);

  const handleClusterClick = (cluster) => {
    setSelectedCluster(cluster);
    // Filter freelancers by location
    const locationFreelancers = freelancers?.filter(f => 
      f?.location?.toLowerCase()?.includes(cluster?.city?.toLowerCase())
    );
    if (locationFreelancers?.length > 0) {
      onFreelancerSelect(locationFreelancers?.[0]);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Map Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Global Talent Map</h3>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Icon name="ZoomIn" size={16} />
            </Button>
            <Button variant="ghost" size="sm">
              <Icon name="ZoomOut" size={16} />
            </Button>
            <Button variant="ghost" size="sm">
              <Icon name="Maximize" size={16} />
            </Button>
          </div>
        </div>
      </div>
      {/* Map Container */}
      <div className="relative h-96 bg-gray-100">
        {/* Google Maps Iframe */}
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Global Freelancer Map"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${mapCenter?.lat},${mapCenter?.lng}&z=2&output=embed`}
          className="absolute inset-0"
        />

        {/* Location Clusters Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {locationClusters?.map((cluster) => (
            <div
              key={cluster?.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer"
              style={{
                left: `${((cluster?.lng + 180) / 360) * 100}%`,
                top: `${((90 - cluster?.lat) / 180) * 100}%`
              }}
              onClick={() => handleClusterClick(cluster)}
            >
              <div className="relative">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shadow-lg transition-transform hover:scale-110 ${
                  selectedCluster?.id === cluster?.id ? 'bg-primary' : 'bg-secondary'
                }`}>
                  {cluster?.count}
                </div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity">
                  {cluster?.city}, {cluster?.country}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Location Stats */}
      <div className="p-4 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">
              {locationClusters?.reduce((sum, cluster) => sum + cluster?.count, 0)}
            </div>
            <div className="text-sm text-muted-foreground">Total Freelancers</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">{locationClusters?.length}</div>
            <div className="text-sm text-muted-foreground">Cities</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">24</div>
            <div className="text-sm text-muted-foreground">Countries</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-foreground">12</div>
            <div className="text-sm text-muted-foreground">Time Zones</div>
          </div>
        </div>
      </div>
      {/* Selected Freelancer Details */}
      {selectedFreelancer && (
        <div className="p-4 border-t border-border bg-muted">
          <div className="flex items-center space-x-3">
            <Image
              src={selectedFreelancer?.avatar}
              alt={selectedFreelancer?.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <h4 className="font-medium text-foreground">{selectedFreelancer?.name}</h4>
              <p className="text-sm text-muted-foreground">{selectedFreelancer?.title}</p>
              <div className="flex items-center space-x-2 mt-1">
                <Icon name="MapPin" size={12} className="text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{selectedFreelancer?.location}</span>
                <span className="text-xs text-muted-foreground">•</span>
                <span className="text-xs text-muted-foreground">${selectedFreelancer?.hourlyRate}/hr</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              View Profile
            </Button>
          </div>
        </div>
      )}
      {/* Legend */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-secondary rounded-full"></div>
              <span className="text-muted-foreground">Available Freelancers</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-primary rounded-full"></div>
              <span className="text-muted-foreground">Selected Location</span>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-primary">
            <Icon name="Filter" size={14} className="mr-1" />
            Filter by Location
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MapView;