import React, { useEffect, useMemo, useState } from "react";

import logo from "./imgs/logo-red.png";
import jsPDF from "jspdf";
import "jspdf-autotable";
import emailjs from "@emailjs/browser";

interface ChecklistItem {
  id: number;
  label: string;
  checked: boolean;
  observation: string;
  category: "general" | "documentacion" | "seguridad";
}

interface User {
  id: number;
  name: string;
}

interface Supervisor extends User {
  password: string;
}

const defaultChecklist: ChecklistItem[] = [
  {
    id: 1,
    label: "Servicio mecanico al día",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 2,
    label: "Cierre Centralizado",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 3,
    label: "Nivel de aceite",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 4,
    label: "Nivel de liquido de frenos",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 5,
    label: "Nivel de líquido dirección asistida",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 6,
    label: "Nivel de líquido refrigerante / anticongelante",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 7,
    label: "Nivel de líquido limpiaparabrisas",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 8,
    label: "Estado de neumáticos",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 9,
    label: "Estado sistema de iluminación",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 10,
    label: "Estado carrocería y cristales",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 11,
    label: "Estado placas de identificación",
    checked: false,
    observation: "",
    category: "general",
  },
  {
    id: 12,
    label: "Tarjeta verde",
    checked: false,
    observation: "",
    category: "documentacion",
  },
  {
    id: 13,
    label: "Autorización de manejo",
    checked: false,
    observation: "",
    category: "documentacion",
  },
  {
    id: 14,
    label: "Seguros",
    checked: false,
    observation: "",
    category: "documentacion",
  },
  {
    id: 15,
    label: "Verificación Técnica al día",
    checked: false,
    observation: "",
    category: "documentacion",
  },
  {
    id: 16,
    label: "Carnet de conducir",
    checked: false,
    observation: "",
    category: "documentacion",
  },
  {
    id: 17,
    label: "DNI",
    checked: false,
    observation: "",
    category: "documentacion",
  },
  {
    id: 18,
    label: "Criquet",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 19,
    label: "Llave de rueda tipo cruz o la original del vehículo",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 20,
    label: "Tacos de madera para calzar ruedas (mínimo dos)",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 21,
    label: "Triángulos reflectivos",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 22,
    label: "Linterna de dos elementos",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 23,
    label: "Chaleco reflectivo",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 24,
    label: "Lanza o Eslinga para remolque",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 25,
    label:
      "Cinturones de seguridad combinados, de cintura y cruzados, tanto para el conductor como para el/los acompañantes",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 26,
    label: "Apoyacabezas en todos los asientos",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 27,
    label: "Matafuegos 1 kg",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 28,
    label: "Matafuegos 5 kg",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 29,
    label: "Red de caja Pick Up",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 30,
    label: "Rueda de auxilio",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 31,
    label: "Conversor de corriente",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 32,
    label: "Compresor",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 33,
    label: "Herramientas",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 34,
    label: "Botiquín",
    checked: false,
    observation: "",
    category: "seguridad",
  },
  {
    id: 35,
    label: "Kit para derrame",
    checked: false,
    observation: "",
    category: "general",
  },
];

const vehicles = [
  { id: 1, label: "AE-412-EQ" },
  { id: 2, label: "AF-193-KI" },
  { id: 14, label: "AF-814-NB" },
  { id: 15, label: "AG-482-CU" },
  { id: 25, label: "AE-695-GV" },
  { id: 28, label: "AG-482-DW" },
  { id: 30, label: "Vehículo alquilado" },
];

const vehicleTypes = [
  { id: 1, label: "Toyota Hilux" },
  { id: 2, label: "Alquilado" },
];

const users = [
  { id: 257, name: "Garcia Jorgelina Lourdes" },
  { id: 247, name: "Huichaqueo Leandro Ariel" },
  { id: 280, name: "Inostroza Jorge Emilio" },
  { id: 286, name: "Muñoz Aguilera Jonathan Abdom" },
  { id: 256, name: "Muñoz Aguilera Rodrigo Alexander" },
  { id: 246, name: "Quinteros Jorge Esteban" },
  { id: 255, name: "Raniqueo Alvaro Tomas" },
  { id: 287, name: "Reyes Erasmo Alejandro" },
  { id: 211, name: "Reyes Castro Benedicto Segundo" },
  { id: 220, name: "Schmoll Santiago Ernesto" },
  { id: 323, name: "Gomez Marcos Fernando" },
  { id: 322, name: "Tejada Gustavo Javier" },
  { id: 321, name: "Tejada Franco Cesar" },
  { id: 207, name: "Caballero Carina" },
  { id: 209, name: "Leiva Carlos" },
  { id: 231, name: "Robles Benjamin" },
  { id: 202, name: "Chiappero Marcos" },
  { id: 284, name: "Grimdich Axel" },
];

const App = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<{
    id: number;
    label: string;
  } | null>(null);
  const [selectedVehicleType, setSelectedVehicleType] = useState("");
  const [checklist, setChecklist] = useState<ChecklistItem[]>(defaultChecklist);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [vehicleAction, setVehicleAction] = useState("");
  const [currentChecklist, setCurrentChecklist] = useState<
    "general" | "documentacion" | "seguridad"
  >("general");
  const [generalObservation, setGeneralObservation] = useState("");
  const [kilometraje, setKilometraje] = useState("");
  const [sending, setSending] = useState(false);
  const date = new Date().toLocaleDateString();

  // Modo alquilado
  const isRental =
    selectedVehicleType === "Alquilado" || selectedVehicle?.id === 30;

  // Si es alquilado y estás en la pestaña "general", saltar a "documentacion"
  useEffect(() => {
    if (isRental && currentChecklist === "general") {
      setCurrentChecklist("documentacion");
    }
  }, [isRental, currentChecklist]);

  const RENTAL_ID = 30;

  const handleVehicleTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedTypeLabel = e.target.value;
    setSelectedVehicleType(selectedTypeLabel);

    if (selectedTypeLabel === "Alquilado") {
      // forzar “vehículo alquilado”
      const vehicleWithId30 = vehicles.find((v) => v.id === RENTAL_ID) || null;
      setSelectedVehicle(vehicleWithId30);

      // Autocompletar items GENERALES con “No Aplica” y desmarcados
      setChecklist((prev) =>
        prev.map((item) =>
          item.category === "general"
            ? { ...item, checked: false, observation: "No Aplica" }
            : item
        )
      );
    } else {
      // habilitar nuevamente la selección de matrícula y limpiar “No Aplica” de generales
      setSelectedVehicle(null);
      setChecklist((prev) =>
        prev.map((item) =>
          item.category === "general" && item.observation === "No Aplica"
            ? { ...item, observation: "" }
            : item
        )
      );
    }
  };

  const handleVehicleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedVehicleId = parseInt(e.target.value, 10);
    const v =
      vehicles.find((vehicle) => vehicle.id === selectedVehicleId) || null;
    setSelectedVehicle(v);

    if (selectedVehicleId === RENTAL_ID) {
      setSelectedVehicleType("Alquilado");
      setChecklist((prev) =>
        prev.map((item) =>
          item.category === "general"
            ? { ...item, checked: false, observation: "No Aplica" }
            : item
        )
      );
    } else {
      // salir del modo “alquilado”
      if (selectedVehicleType === "Alquilado") setSelectedVehicleType("");
      setChecklist((prev) =>
        prev.map((item) =>
          item.category === "general" && item.observation === "No Aplica"
            ? { ...item, observation: "" }
            : item
        )
      );
    }
  };

  const handleChecklistChange = (id: number, field: string, value: any) => {
    setChecklist(
      checklist.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const handleUserChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedUserId = parseInt(e.target.value);
    const selectedUser = users.find((user) => user.id === selectedUserId);
    setSelectedUser(selectedUser || null);
  };

  const handleVehicleActionChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setVehicleAction(e.target.value);
  };

  const handleCurrentChecklistChange = (
    category: "general" | "documentacion" | "seguridad"
  ) => {
    setCurrentChecklist(category);
  };

  const handleGeneralObservationChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setGeneralObservation(e.target.value);
  };

  const handleKilometrajeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKilometraje(e.target.value);
  };

  const armaContenidoTXT = (): string => {
    if (!selectedVehicle || !selectedUser) return "";

    let contenido = "";
    const fecha = date;
    const encargado = selectedUser.id;
    const accion = vehicleAction;
    const km = kilometraje;
    const vehiculo = selectedVehicle.id;
    const obsgene = generalObservation || "Sin observaciones adicionales";

    contenido +=
      [fecha, encargado, accion, km, vehiculo, obsgene].join(";") + "\n";

    checklist.forEach((item, index) => {
      const idLista = index + 1;
      const estado = item.checked ? "ok" : "no";
      const obs = item.observation || "-";
      contenido += [idLista, estado, obs].join(";") + "\n";
    });

    return contenido;
  };

  const createBase64File = (content: string) => {
    return `data:text/plain;base64,${btoa(
      unescape(encodeURIComponent(content))
    )}`;
  };

  const sendChecklistByEmail = async () => {
    // Validaciones antes de enviar
    if (!selectedVehicle || !selectedUser) {
      alert("Por favor, completa todas las casillas.");
      return;
    }

    // ✅ NUEVA VALIDACIÓN PARA KILOMETRAJE
    if (!kilometraje || kilometraje.trim() === "") {
      alert("Por favor, ingresa el kilometraje actual.");
      return;
    }

    // ✅ Validar que el kilometraje sea un número válido y positivo
    if (isNaN(Number(kilometraje)) || Number(kilometraje) < 0) {
      alert("Por favor, ingresa un kilometraje válido (número positivo).");
      return;
    }

    setSending(true);

    // Formatear fecha como YYYY_MM_DD
    const hoy = new Date();
    const año = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");
    const fecha = `${año}_${mes}_${dia}`;

    try {
      const result = await emailjs.send(
        "service_n5tktzj", // tu Service ID
        "template_kmbubdz", // tu Template ID
        {
          // 👉 variables que usás en la plantilla
          //          to_email: "parradamian92@gmail.com", // si la plantilla usa {{to_email}}

          to_email: "garcia.jorgelina@reding.com.ar",
          vehiculo: selectedVehicle.label,
          usuario: selectedUser.name,
          fecha: fecha,
          kilometraje,
          accion: vehicleAction,
          checklist_contenido: armaContenidoTXT(), // el “TXT” pegado en <pre>
        },
        "t9HaLpIqulseqffJ6" // tu Public Key
      );

      console.log("Correo enviado!", result);
      alert("✅ Correo enviado con éxito");
    } catch (error: any) {
      console.error("Error al enviar:", error);
      alert(
        `❌ Falló el envío: ${
          error?.text || error?.message || "Error desconocido"
        }`
      );
    } finally {
      setSending(false);
    }
  };

  {
    /*
  //genera el txt con los datos
  
  const generateTXT = (
    estadoSalida: "normal" | "observaciones" | "no-autorizado"
  ) => {
    if (!selectedVehicle || !selectedUser) return;

    let contenido = "";

    // Formatear fecha como YYYY_MM_DD
    const hoy = new Date();
    const año = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");
    const fecha = `${año}_${mes}_${dia}`;

    // Observaciones generales tal como están
    const obsgene = generalObservation || "Sin observaciones adicionales";

    // Datos principales (primera línea)
    const encargado = selectedUser.id;
    const accion = vehicleAction;
    const km = kilometraje;
    const vehiculo = selectedVehicle.id;

    contenido +=
      [fecha, encargado, accion, km, vehiculo, obsgene].join(";") + "\n";

    // Checklist (una línea por cada pregunta)
    checklist.forEach((item, index) => {
      const idLista = index + 1;
      const estado = item.checked ? "ok" : "no";
      const obs = item.observation || "-";
      contenido += [idLista, estado, obs].join(";") + "\n";
    });

    // Descargar archivo .txt
    const blob = new Blob([contenido], { type: "text/plain" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = `${fecha}_${selectedUser.name.replace(/\s+/g, "_")}_${
      selectedVehicle.label
    }_${vehicleAction}.txt`;
    enlace.click();
  };

*/
  }

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded-md shadow-md">
      <div className="flex justify-between items-center mb-4">
        <img src={logo} alt="Logo" className="w-32 h-auto" />
        <div className="border p-2 text-center">
          <div className="font-bold">
            CONTROL SALIDA / REINGRESO DE VEHICULO{" "}
          </div>
          <div className="text-sm">RC-6.3-1</div>
          <div className="text-sm">FECHA: 01/10/2025</div>
          <div className="text-sm">Rev.: 08</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="vehicleType"
          >
            Tipo de vehículo
          </label>
          <select
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            name="vehicleType"
            value={selectedVehicleType}
            onChange={handleVehicleTypeChange}
          >
            <option value="">Seleccione un tipo de vehículo</option>
            {vehicleTypes.map((type) => (
              <option key={type.id} value={type.label}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label
            className="block text-gray-700 text-sm font-bold mb-2"
            htmlFor="vehicle"
          >
            Matrícula del vehículo
          </label>
          <select
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            name="vehicle"
            value={
              selectedVehicleType === "Alquilado"
                ? RENTAL_ID
                : selectedVehicle?.id || ""
            }
            onChange={handleVehicleChange}
            disabled={selectedVehicleType === "Alquilado"} // <- ¡clave!
          >
            <option value="">Seleccione una matrícula</option>
            {vehicles
              .filter((vehicle) => vehicle.id !== RENTAL_ID)
              .map((vehicle) => (
                <option key={vehicle.id} value={vehicle.id}>
                  {vehicle.label}
                </option>
              ))}
            {/* Opción de alquilado siempre visible al final */}
            <option value={RENTAL_ID}>Vehículo alquilado</option>
          </select>
        </div>
      </div>

      {selectedVehicle && (
        <>
          <h2 className="text-xl font-bold mb-4 mt-6 border-b pb-2">
            Información del verificador
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="user"
              >
                Verificador
              </label>
              <select
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                name="user"
                value={selectedUser?.id || ""}
                onChange={handleUserChange}
                required
              >
                <option value="">Seleccione un verificador</option>
                {users.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="date"
              >
                Fecha
              </label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline bg-gray-100"
                type="text"
                name="date"
                value={date}
                readOnly
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="vehicleAction"
              >
                Acción
              </label>
              <div className="flex gap-4">
                <div>
                  <input
                    type="radio"
                    id="salida"
                    name="vehicleAction"
                    value="Salida"
                    checked={vehicleAction === "Salida"}
                    onChange={handleVehicleActionChange}
                    className="mr-2"
                  />
                  <label htmlFor="salida">Salida</label>
                </div>
                <div>
                  <input
                    type="radio"
                    id="reingreso"
                    name="vehicleAction"
                    value="Reingreso"
                    checked={vehicleAction === "Reingreso"}
                    onChange={handleVehicleActionChange}
                    className="mr-2"
                  />
                  <label htmlFor="reingreso">Regreso</label>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="kilometraje"
              >
                Kilometraje
              </label>
              <input
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                type="number"
                name="kilometraje"
                value={kilometraje}
                onChange={handleKilometrajeChange}
                placeholder="Ingrese el kilometraje actual"
                required
                min="0"
              />
            </div>
          </div>

          <h2 className="text-xl font-bold mb-4 mt-6 border-b pb-2">
            Lista de verificación
          </h2>
          <p className="text-gray-600 mb-4">
            Completar todos los elementos de la lista de verificación antes de
            enviar.
          </p>

          <div className="flex mb-4">
            <button
              disabled={isRental}
              title={
                isRental
                  ? "General no aplica para vehículo alquilado"
                  : undefined
              }
              className={`flex-1 py-2 px-4 border rounded-l ${
                currentChecklist === "general"
                  ? "bg-blue-500 text-white"
                  : "bg-white"
              } ${isRental ? "opacity-50 cursor-not-allowed" : ""}`}
              onClick={() => !isRental && setCurrentChecklist("general")}
            >
              General
            </button>

            <button
              className={`flex-1 py-2 px-4 border-t border-b ${
                currentChecklist === "documentacion"
                  ? "bg-blue-500 text-white"
                  : "bg-white"
              }`}
              onClick={() => handleCurrentChecklistChange("documentacion")}
            >
              Documentación
            </button>
            <button
              className={`flex-1 py-2 px-4 border rounded-r ${
                currentChecklist === "seguridad"
                  ? "bg-blue-500 text-white"
                  : "bg-white"
              }`}
              onClick={() => handleCurrentChecklistChange("seguridad")}
            >
              Seguridad
            </button>
          </div>

          <div className="overflow-x-auto mb-6">
            <table className="w-full border-collapse bg-white shadow-sm rounded-md">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-4 py-2 text-left">
                    Elemento de control
                  </th>
                  <th className="border px-4 py-2 text-center w-16">OK</th>
                  <th className="border px-4 py-2 text-left">Observación</th>
                </tr>
              </thead>
              <tbody>
                {checklist
                  .filter((item) => item.category === currentChecklist)
                  .map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="border px-4 py-2">{item.label}</td>
                      <td className="border px-4 py-2 text-center">
                        <input
                          type="checkbox"
                          checked={item.checked}
                          onChange={() =>
                            handleChecklistChange(
                              item.id,
                              "checked",
                              !item.checked
                            )
                          }
                          className="w-5 h-5 accent-blue-500"
                        />
                      </td>
                      <td className="border px-4 py-2">
                        <input
                          type="text"
                          value={item.observation}
                          onChange={(e) =>
                            handleChecklistChange(
                              item.id,
                              "observation",
                              e.target.value
                            )
                          }
                          className="w-full p-1 border rounded"
                          placeholder="Agregar observación si es necesario"
                        />
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <div className="mb-6">
            <label
              className="block text-gray-700 text-sm font-bold mb-2"
              htmlFor="generalObservation"
            >
              Observación general
            </label>
            <textarea
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              name="generalObservation"
              value={generalObservation}
              onChange={handleGeneralObservationChange}
              rows={4}
              placeholder="Ingrese observaciones generales adicionales"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <button
              onClick={() => {
                //      generateTXT("normal");
                sendChecklistByEmail();
              }}
              className="bg-green-500 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-300 ease-in-out transform hover:-translate-y-1"
              //onClick={sendChecklistByEmail}
              //disabled={sending}
              //className={`${
              // sending ? "bg-gray-400" : "bg-green-500 hover:bg-green-600"
              // } text-white font-bold py-3 px-6 rounded-lg shadow-md`}
              // {sending ? "Enviando…" : "Generar .txt"}
            >
              Enviar TXT
            </button>
          </div>

          <div className="bg-gray-100 border border-gray-300 rounded-lg p-4 text-sm mb-4">
            <p className="font-bold mb-2">
              La verificación está a cargo del área técnica.
            </p>
            <p className="mb-2">
              La persona a quien se entrega el vehículo lo tiene a su cargo
              hasta su devolución. En caso de inconvenientes durante el
              transcurso del trabajo, deberá comunicarse con la empresa para
              solicitar instrucciones.
            </p>
            <p className="mb-2">
              Toda anomalía relacionada con el vehículo entregado que se
              produzca durante el transcurso de los trabajos será registrada en
              la columna "Observación".
            </p>
            <p>
              La persona a cargo del vehículo deberá cumplir con la legislación
              nacional, provincial y municipal del territorio por el que se deba
              desplazar, así como con las normas que establezca RED INGENIERIA
              SRL, en particular el procedimiento de manejo seguro de vehículos
              (RC-SSA-07).
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
