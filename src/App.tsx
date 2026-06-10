import { useState } from "react";
import "./App.css";
import {
  mockQueue,
  isCardiacPatient,
  isPediatricPatient,
} from "./types/triage";
import type { Patient } from "./types/triage";

export default function App() {
  const [patients] = useState<Patient[]>(mockQueue);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  return (
    <div className="mx-auto max-w-xl p-6 font-sans">
      <header className="mb-6 border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-900">
          Hospital Triage Dashboard
        </h1>
        <p className="text-sm text-gray-500">Active ER Waiting Room Queue</p>
      </header>

      <main>
        <h2 className="mb-3 text-lg font-semibold text-gray-700">
          Patient Queue
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          {patients.map((patient) => {
            return (
              <div
                key={patient.id}
                onClick={() => setSelectedPatient(patient)}
                className="p-4 border rounded-xl cursor-pointer bg-white shadow-sm hover:border-blue-400"
              >
                <strong className="block text-gray-900">{patient.name}</strong>
                <span className="text-xs text-gray-500">
                  Age: {patient.age}
                </span>
                <span className="block text-xs font-semibold text-blue-600 mt-2">
                  Type: {patient.conditionType}
                </span>
              </div>
            );
          })}
        </div>
      </main>

      <footer>
        {selectedPatient ? (
          <div className="bg-gray-800 text-white p-5 rounded-xl">
            <h3 className="mb-3 pb-2 border-b border-gray-700 font-semibold">
              Triage File: {selectedPatient.name}
            </h3>

            {isCardiacPatient(selectedPatient) && (
              <div className="space-y-1 text-sm text-gray-300">
                <p>
                  Heart Rate:{" "}
                  <strong className="text-red-400">
                    {selectedPatient.heartRate} BPM
                  </strong>
                </p>
                <p>
                  Systolic Blood Pressure: {selectedPatient.bloodPressureSys}{" "}
                  mmHg
                </p>
              </div>
            )}

            {isPediatricPatient(selectedPatient) && (
              <div className="space-y-1 text-sm text-gray-300">
                <p>Guardian: {selectedPatient.parentGuardianName}</p>
                <p>
                  Fever Temperature:{" "}
                  <strong className="text-amber-400">
                    {selectedPatient.currentFeverCelsius}°C
                  </strong>
                </p>
              </div>
            )}

            {selectedPatient.conditionType === "TRAUMA" && (
              <div className="space-y-1 text-sm text-gray-300">
                <p>Injury Location: {selectedPatient.injuryLocation}</p>
                <p>
                  Requires Immediate Surgery:{" "}
                  {selectedPatient.requiresSurgery ? "🔴 YES" : "🟢 NO"}
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center p-6 border-2 border-dashed rounded-xl text-gray-400 bg-gray-50">
            Select a patient card above to begin triage analysis.
          </div>
        )}
      </footer>
    </div>
  );
}
