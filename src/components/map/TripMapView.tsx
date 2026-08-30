'use client';

import React, { useState } from 'react';
import { Trip, ItineraryItem, ItemType } from '@/types';
import {
  MapPin,
  Plane,
  Car,
  Hotel,
  Ticket,
  Train,
  AlertOctagon,
  Sparkles,
  Layers,
  ZoomIn,
  ZoomOut,
  Navigation,
} from 'lucide-react';
import { formatTimeOnly } from '@/lib/engine/dependency-engine';

interface TripMapViewProps {
  trip: Trip;
  highlightedItemId?: string;
}

export const TripMapView: React.FC<TripMapViewProps> = ({ trip, highlightedItemId }) => {
  const [selectedItem, setSelectedItem] = useState<ItineraryItem | null>(
    trip.items[0] || null
  );

  // Map markers for European Summer Escape
  const waypoints = [
    {
      id: 'delhi',
      title: 'Delhi IGI Airport (DEL)',
      type: 'FLIGHT' as ItemType,
      city: 'Delhi',
      coords: { x: '18%', y: '68%' },
      status: 'SAFE',
      itemId: 'item-flight-del-cdg',
      details: 'Flight AI 204 Departure • 10:00',
    },
    {
      id: 'cdg',
      title: 'Paris Charles de Gaulle (CDG)',
      type: 'FLIGHT' as ItemType,
      city: 'Paris',
      coords: { x: '42%', y: '45%' },
      status: trip.items[0]?.status || 'SAFE',
      itemId: 'item-flight-del-cdg',
      details: 'Arrival Gate 2E • 18:00 (Delayed: 21:00)',
    },
    {
      id: 'paris-hotel',
      title: 'Le Grand Paris Hotel (Opera)',
      type: 'HOTEL' as ItemType,
      city: 'Paris',
      coords: { x: '45%', y: '48%' },
      status: trip.items[2]?.status || 'SAFE',
      itemId: 'item-hotel-paris',
      details: 'Check-in: 20:00 (Late Notice Active)',
    },
    {
      id: 'louvre',
      title: 'Louvre Museum Pyramid',
      type: 'ACTIVITY' as ItemType,
      city: 'Paris',
      coords: { x: '46%', y: '52%' },
      status: trip.items[3]?.status || 'SAFE',
      itemId: 'item-museum-louvre',
      details: 'VIP Guided Tour • Day 2 10:00',
    },
    {
      id: 'gare-du-nord',
      title: 'Paris Gare du Nord',
      type: 'TRAIN' as ItemType,
      city: 'Paris',
      coords: { x: '44%', y: '43%' },
      status: trip.items[4]?.status || 'SAFE',
      itemId: 'item-train-paris-ams',
      details: 'Eurostar 9042 Departure • 16:00',
    },
    {
      id: 'amsterdam-centraal',
      title: 'Amsterdam Centraal Station',
      type: 'TRAIN' as ItemType,
      city: 'Amsterdam',
      coords: { x: '62%', y: '32%' },
      status: trip.items[4]?.status || 'SAFE',
      itemId: 'item-train-paris-ams',
      details: 'Arrival • 19:20',
    },
    {
      id: 'amsterdam-hotel',
      title: 'Canal View Boutique Hotel',
      type: 'HOTEL' as ItemType,
      city: 'Amsterdam',
      coords: { x: '64%', y: '35%' },
      status: trip.items[5]?.status || 'SAFE',
      itemId: 'item-hotel-amsterdam',
      details: 'Check-in • 20:00',
    },
    {
      id: 'amsterdam-canal',
      title: 'Damrak Canal Cruise Pier',
      type: 'ACTIVITY' as ItemType,
      city: 'Amsterdam',
      coords: { x: '66%', y: '30%' },
      status: trip.items[6]?.status || 'SAFE',
      itemId: 'item-activity-canal-tour',
      details: 'Day 3 Canal Cruise • 11:00',
    },
  ];

  const getItemIcon = (type: ItemType) => {
    switch (type) {
      case 'FLIGHT':
        return <Plane size={14} />;
      case 'TRANSFER':
        return <Car size={14} />;
      case 'HOTEL':
        return <Hotel size={14} />;
      case 'TRAIN':
        return <Train size={14} />;
      default:
        return <Ticket size={14} />;
    }
  };

  return (
    <div className="rounded-3xl glass-panel border border-card-border p-6 shadow-xl relative overflow-hidden">
      {/* Map Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-accent mb-1">
            <Navigation size={14} />
            <span>Interactive Disruption Route Map</span>
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Trans-Continental & Urban Transit Graph
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Real-time geospatial tracking of airport corridors, transfer vectors, and affected nodes.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-text-secondary px-3 py-1.5 rounded-xl bg-card-elevated border border-card-border">
            <span className="w-2.5 h-2.5 rounded-full bg-status-success inline-block" />
            <span>Safe</span>
          </span>
          <span className="flex items-center gap-1.5 text-xs text-text-secondary px-3 py-1.5 rounded-xl bg-card-elevated border border-card-border">
            <span className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse inline-block" />
            <span>Disrupted Path</span>
          </span>
        </div>
      </div>

      {/* Map Canvas / Grid Container */}
      <div className="relative w-full h-[420px] rounded-2xl bg-[#090912] border border-card-border/80 overflow-hidden select-none">
        {/* Dark Grid Background Vector */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#2E2E48 1px, transparent 1px), radial-gradient(#2E2E48 1px, #090912 1px)`,
            backgroundSize: '40px 40px',
            backgroundPosition: '0 0, 20px 20px',
          }}
        />

        {/* SVG Curved Travel Vector Routes */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="flightGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E50920" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FF3045" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="safeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22C55E" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Delhi to Paris Arc (Flight Path) */}
          <path
            d="M 140 280 Q 280 120 330 190"
            fill="none"
            stroke="url(#flightGradient)"
            strokeWidth="3"
            strokeDasharray="6,4"
            className="animate-pulse"
          />

          {/* Paris CDG to Hotel Vector */}
          <line
            x1="330"
            y1="190"
            x2="360"
            y2="205"
            stroke="#EF4444"
            strokeWidth="2.5"
            strokeDasharray="4,2"
          />

          {/* Paris Hotel to Louvre */}
          <line
            x1="360"
            y1="205"
            x2="370"
            y2="225"
            stroke="#22C55E"
            strokeWidth="2"
          />

          {/* Paris Gare du Nord to Amsterdam Centraal (Eurostar High-speed) */}
          <path
            d="M 355 180 Q 430 120 500 135"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="3"
          />

          {/* Amsterdam Centraal to Canal Tour */}
          <line
            x1="500"
            y1="135"
            x2="530"
            y2="130"
            stroke="#22C55E"
            strokeWidth="2"
          />
        </svg>

        {/* Waypoint Interactive Markers */}
        {waypoints.map(wp => {
          const isSelected = selectedItem?.id === wp.itemId;
          const isDisrupted = wp.status === 'DISRUPTED';
          const isAtRisk = wp.status === 'AT_RISK';

          return (
            <div
              key={wp.id}
              style={{ left: wp.coords.x, top: wp.coords.y }}
              onClick={() => {
                const found = trip.items.find(i => i.id === wp.itemId);
                if (found) setSelectedItem(found);
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10 transition-transform duration-300 ${
                isSelected ? 'scale-125 z-20' : 'hover:scale-110'
              }`}
            >
              {/* Pulsing ring if disrupted */}
              {isDisrupted && (
                <div className="absolute inset-0 w-8 h-8 -m-1 rounded-full bg-brand-red/40 animate-ping" />
              )}

              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center border shadow-lg transition-all ${
                  isDisrupted
                    ? 'bg-status-danger text-white border-brand-accent shadow-glow'
                    : isAtRisk
                    ? 'bg-status-warning text-black border-yellow-300 shadow-glow-amber'
                    : isSelected
                    ? 'bg-brand-red text-white border-white shadow-glow'
                    : 'bg-card-elevated text-text-secondary border-card-border hover:text-white'
                }`}
              >
                {getItemIcon(wp.type)}
              </div>

              {/* Waypoint Label */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-md bg-black/90 border border-card-border text-[10px] font-bold text-white pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity">
                {wp.title.split('(')[0]}
              </div>
            </div>
          );
        })}

        {/* Selected Item Floating Details Card */}
        {selectedItem && (
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-96 rounded-2xl glass-panel-elevated p-4 border border-card-border shadow-2xl z-30">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono text-brand-accent font-bold uppercase tracking-wider">
                  {selectedItem.type} GEOPOSITION
                </span>
                <h4 className="text-sm font-bold text-white mt-0.5">{selectedItem.title}</h4>
                <p className="text-xs text-text-secondary mt-0.5">
                  {selectedItem.locationStart} {selectedItem.locationEnd ? `➔ ${selectedItem.locationEnd}` : ''}
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs font-bold text-white font-mono">
                  {formatTimeOnly(selectedItem.startTime)}
                </span>
              </div>
            </div>

            {selectedItem.disruptionReason && (
              <div className="mt-2.5 p-2 rounded-xl bg-brand-red/20 border border-brand-red/50 text-[11px] font-medium text-red-200 flex items-center gap-2">
                <AlertOctagon size={13} className="text-brand-accent shrink-0" />
                <span>{selectedItem.disruptionReason}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
