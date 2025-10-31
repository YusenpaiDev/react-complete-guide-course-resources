"use client";

import { useState } from "react";
import MapView from "@/components/MapView";
import ContactList from "@/components/ContactList";
import SearchBar from "@/components/SearchBar";

export interface Contact {
  id: string;
  name: string;
  phone: string;
  location: {
    lat: number;
    lng: number;
  };
  lastSeen: string;
  status: "online" | "offline";
}

const mockContacts: Contact[] = [
  {
    id: "1",
    name: "Ahmad Rizki",
    phone: "+62 812-3456-7890",
    location: { lat: -6.2088, lng: 106.8456 },
    lastSeen: "2 menit yang lalu",
    status: "online",
  },
  {
    id: "2",
    name: "Siti Nurhaliza",
    phone: "+62 813-9876-5432",
    location: { lat: -6.1751, lng: 106.8650 },
    lastSeen: "15 menit yang lalu",
    status: "online",
  },
  {
    id: "3",
    name: "Budi Santoso",
    phone: "+62 821-5555-4444",
    location: { lat: -6.2293, lng: 106.8183 },
    lastSeen: "1 jam yang lalu",
    status: "offline",
  },
  {
    id: "4",
    name: "Dewi Lestari",
    phone: "+62 856-7777-8888",
    location: { lat: -6.1944, lng: 106.8229 },
    lastSeen: "5 menit yang lalu",
    status: "online",
  },
  {
    id: "5",
    name: "Eko Prasetyo",
    phone: "+62 878-1234-5678",
    location: { lat: -6.2615, lng: 106.7810 },
    lastSeen: "30 menit yang lalu",
    status: "offline",
  },
];

export default function Home() {
  const [contacts] = useState<Contact[]>(mockContacts);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.phone.includes(searchQuery)
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-96 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">
            Phone Tracker
          </h1>
          <p className="text-sm text-gray-500">
            Lacak lokasi kontak tersimpan
          </p>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-gray-200">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>

        {/* Contact List */}
        <div className="flex-1 overflow-y-auto">
          <ContactList
            contacts={filteredContacts}
            selectedContact={selectedContact}
            onSelectContact={setSelectedContact}
          />
        </div>

        {/* Stats Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between text-sm">
            <div>
              <span className="text-gray-500">Total Kontak:</span>
              <span className="ml-2 font-semibold text-gray-900">
                {contacts.length}
              </span>
            </div>
            <div>
              <span className="text-gray-500">Online:</span>
              <span className="ml-2 font-semibold text-green-600">
                {contacts.filter((c) => c.status === "online").length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Map View */}
      <div className="flex-1 relative">
        <MapView
          contacts={filteredContacts}
          selectedContact={selectedContact}
          onSelectContact={setSelectedContact}
        />
      </div>
    </div>
  );
}
