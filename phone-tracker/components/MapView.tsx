"use client";

import { useEffect, useRef, useState } from "react";
import { Contact } from "@/app/page";

interface MapViewProps {
  contacts: Contact[];
  selectedContact: Contact | null;
  onSelectContact: (contact: Contact | null) => void;
}

export default function MapView({
  contacts,
  selectedContact,
  onSelectContact,
}: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const [hoveredContact, setHoveredContact] = useState<Contact | null>(null);

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-green-50">
      {/* Map Container */}
      <div ref={mapRef} className="w-full h-full relative overflow-hidden">
        {/* Grid Background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(to right, #94a3b8 1px, transparent 1px),
              linear-gradient(to bottom, #94a3b8 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Map Markers */}
        {contacts.map((contact, index) => {
          const isSelected = selectedContact?.id === contact.id;
          const isHovered = hoveredContact?.id === contact.id;
          const x = 20 + (index * 150) % 80;
          const y = 15 + (index * 120) % 70;

          return (
            <div
              key={contact.id}
              className="absolute transition-all duration-300"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                transform: `translate(-50%, -50%) ${
                  isSelected || isHovered ? "scale(1.2)" : "scale(1)"
                }`,
              }}
            >
              {/* Pulse Animation for Online Users */}
              {contact.status === "online" && (
                <div className="absolute inset-0 animate-ping">
                  <div className="w-12 h-12 bg-green-400 rounded-full opacity-75" />
                </div>
              )}

              {/* Marker */}
              <button
                onClick={() =>
                  onSelectContact(
                    isSelected ? null : contact
                  )
                }
                onMouseEnter={() => setHoveredContact(contact)}
                onMouseLeave={() => setHoveredContact(null)}
                className={`relative z-10 w-12 h-12 rounded-full border-4 transition-all duration-200 ${
                  contact.status === "online"
                    ? "bg-green-500 border-white shadow-lg shadow-green-500/50"
                    : "bg-gray-400 border-white shadow-lg"
                } ${
                  isSelected
                    ? "ring-4 ring-blue-500 ring-offset-2"
                    : ""
                } hover:shadow-xl`}
              >
                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                  {contact.name.charAt(0)}
                </div>
              </button>

              {/* Info Card */}
              {(isSelected || isHovered) && (
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-20 animate-fadeIn">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900">
                        {contact.name}
                      </h3>
                      <p className="text-sm text-gray-600">{contact.phone}</p>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        contact.status === "online"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {contact.status === "online" ? "Online" : "Offline"}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mb-3">
                    Terakhir terlihat: {contact.lastSeen}
                  </div>
                  <div className="text-xs text-gray-400 font-mono">
                    📍 {contact.location.lat.toFixed(4)},{" "}
                    {contact.location.lng.toFixed(4)}
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100 flex gap-2">
                    <button className="flex-1 px-3 py-2 bg-blue-500 text-white text-xs font-semibold rounded-lg hover:bg-blue-600 transition-colors">
                      Lihat Rute
                    </button>
                    <button className="flex-1 px-3 py-2 bg-gray-100 text-gray-700 text-xs font-semibold rounded-lg hover:bg-gray-200 transition-colors">
                      Hubungi
                    </button>
                  </div>
                </div>
              )}

              {/* Connection Line to Selected */}
              {selectedContact &&
                selectedContact.id !== contact.id &&
                isSelected === false && (
                  <svg
                    className="absolute top-0 left-0 pointer-events-none"
                    style={{
                      width: "100vw",
                      height: "100vh",
                    }}
                  >
                    <line
                      x1="50%"
                      y1="50%"
                      x2={`${x}%`}
                      y2={`${y}%`}
                      stroke="#3b82f6"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                      opacity="0.3"
                    />
                  </svg>
                )}
            </div>
          );
        })}

        {/* Legend */}
        <div className="absolute bottom-6 left-6 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
          <h4 className="text-sm font-bold text-gray-900 mb-3">Legenda</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow" />
              <span className="text-xs text-gray-600">Online</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-gray-400 rounded-full border-2 border-white shadow" />
              <span className="text-xs text-gray-600">Offline</span>
            </div>
          </div>
        </div>

        {/* Map Controls */}
        <div className="absolute top-6 right-6 flex flex-col gap-2">
          <button className="w-10 h-10 bg-white rounded-lg shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <span className="text-gray-700 font-bold text-lg">+</span>
          </button>
          <button className="w-10 h-10 bg-white rounded-lg shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <span className="text-gray-700 font-bold text-lg">−</span>
          </button>
          <button className="w-10 h-10 bg-white rounded-lg shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors">
            <span className="text-gray-700 text-sm">⟲</span>
          </button>
        </div>

        {/* Info Banner */}
        {selectedContact && (
          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-white rounded-lg shadow-lg px-6 py-3 border border-gray-200 animate-fadeIn">
            <p className="text-sm text-gray-600">
              Menampilkan lokasi:{" "}
              <span className="font-bold text-gray-900">
                {selectedContact.name}
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
