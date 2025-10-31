"use client";

import { Contact } from "@/app/page";

interface ContactListProps {
  contacts: Contact[];
  selectedContact: Contact | null;
  onSelectContact: (contact: Contact) => void;
}

export default function ContactList({
  contacts,
  selectedContact,
  onSelectContact,
}: ContactListProps) {
  if (contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-gray-400">
        <svg
          className="w-16 h-16 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <p className="text-sm font-medium">Tidak ada kontak ditemukan</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-100">
      {contacts.map((contact) => {
        const isSelected = selectedContact?.id === contact.id;

        return (
          <button
            key={contact.id}
            onClick={() => onSelectContact(contact)}
            className={`w-full p-4 text-left transition-all duration-200 hover:bg-gray-50 ${
              isSelected ? "bg-blue-50 border-l-4 border-blue-500" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              {/* Avatar */}
              <div
                className={`relative flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                  contact.status === "online"
                    ? "bg-gradient-to-br from-green-400 to-green-600"
                    : "bg-gradient-to-br from-gray-400 to-gray-600"
                }`}
              >
                {contact.name.charAt(0)}
                {/* Status Indicator */}
                <div
                  className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${
                    contact.status === "online" ? "bg-green-500" : "bg-gray-400"
                  }`}
                />
              </div>

              {/* Contact Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-1">
                  <h3
                    className={`font-semibold truncate ${
                      isSelected ? "text-blue-900" : "text-gray-900"
                    }`}
                  >
                    {contact.name}
                  </h3>
                  {contact.status === "online" && (
                    <span className="flex-shrink-0 ml-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                      Online
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-600 mb-1">{contact.phone}</p>

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>{contact.lastSeen}</span>
                </div>

                <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="font-mono">
                    {contact.location.lat.toFixed(4)},{" "}
                    {contact.location.lng.toFixed(4)}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            {isSelected && (
              <div className="mt-3 pt-3 border-t border-gray-200 flex gap-2">
                <button className="flex-1 px-3 py-2 bg-blue-500 text-white text-xs font-semibold rounded-lg hover:bg-blue-600 transition-colors">
                  Lihat di Peta
                </button>
                <button className="flex-1 px-3 py-2 bg-green-500 text-white text-xs font-semibold rounded-lg hover:bg-green-600 transition-colors">
                  Hubungi
                </button>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
