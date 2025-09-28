"use client";

import { useState, useEffect } from "react";
import {
  Pill,
  Calendar,
  Phone,
  Settings,
  User,
  Clock,
  Heart,
  Shield,
  Home as HomeIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    setActiveTab("home");
  }, []);

  const menuItems = [
    { id: "home", icon: HomeIcon, label: "Início", color: "bg-blue-500" },
    { id: "medicines", icon: Pill, label: "Remédios", color: "bg-green-500" },
    {
      id: "appointments",
      icon: Calendar,
      label: "Consultas",
      color: "bg-purple-500",
    },
    { id: "emergency", icon: Phone, label: "Emergência", color: "bg-red-500" },
    { id: "profile", icon: User, label: "Perfil", color: "bg-orange-500" },
  ];

  const todayMedicines = [
    { name: "Aspirina", time: "08:00", taken: true },
    { name: "Vitamina D", time: "12:00", taken: false },
    { name: "Pressão", time: "18:00", taken: false },
  ];

  const upcomingAppointments = [
    {
      doctor: "Dr. João",
      specialty: "Cardiologia",
      date: "15/01",
      time: "14:00",
    },
    {
      doctor: "Dra. Maria",
      specialty: "Clínico Geral",
      date: "20/01",
      time: "10:30",
    },
  ];

  const emergencyContacts = [
    { name: "Filho João", phone: "(11) 99999-9999", relation: "Filho" },
    { name: "SAMU", phone: "192", relation: "Emergência" },
    { name: "Hospital", phone: "(11) 3333-3333", relation: "Hospital" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-5xl font-bold text-blue-900 mb-4">
                Bom dia!
              </h1>
              <p className="text-2xl text-soft-blue">
                Como você está se sentindo hoje?
              </p>
            </div>

            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-900 flex items-center gap-3">
                  <Clock className="h-8 w-8 text-blue-600" />
                  Remédios de Hoje
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {todayMedicines.map((medicine, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-5 bg-soft-blue rounded-xl"
                  >
                    <div>
                      <p className="font-bold text-blue-900 text-xl">
                        {medicine.name}
                      </p>
                      <p className="text-soft-gray text-lg">{medicine.time}</p>
                    </div>
                    <Button
                      className={
                        medicine.taken
                          ? "bg-green-500 hover:bg-green-600 text-lg px-6 py-3"
                          : "bg-blue-500 hover:bg-blue-600 text-lg px-6 py-3"
                      }
                    >
                      {medicine.taken ? "Tomado ✓" : "Tomar"}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-900 flex items-center gap-3">
                  <Calendar className="h-8 w-8 text-blue-600" />
                  Próximas Consultas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingAppointments.map((appointment, index) => (
                  <div key={index} className="p-5 bg-soft-blue rounded-xl">
                    <p className="font-bold text-blue-900 text-xl">
                      {appointment.doctor}
                    </p>
                    <p className="text-soft-gray text-lg">
                      {appointment.specialty}
                    </p>
                    <p className="text-blue-500 text-lg">
                      {appointment.date} às {appointment.time}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        );

      case "medicines":
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-5xl font-bold text-blue-900 mb-4">
                Meus Remédios
              </h1>
              <p className="text-2xl text-soft-blue">
                Gerencie seus medicamentos
              </p>
            </div>

            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-900">
                  Remédios Cadastrados
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {todayMedicines.map((medicine, index) => (
                  <div
                    key={index}
                    className="p-6 bg-soft-blue rounded-xl border border-blue-200"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-2xl text-blue-900">
                          {medicine.name}
                        </h3>
                        <p className="text-soft-gray text-lg">
                          Horário: {medicine.time}
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Button className="px-6 py-3 text-lg" variant="outline">
                          Editar
                        </Button>
                        <Button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 text-lg">
                          Tomar
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                <Button className="w-full bg-green-500 hover:bg-green-600 text-xl py-6 rounded-xl">
                  + Adicionar Novo Remédio
                </Button>
              </CardContent>
            </Card>
          </div>
        );

      case "appointments":
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-5xl font-bold text-blue-900 mb-4">
                Consultas Médicas
              </h1>
              <p className="text-2xl text-soft-blue">
                Acompanhe suas consultas
              </p>
            </div>

            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-900">
                  Próximas Consultas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {upcomingAppointments.map((appointment, index) => (
                  <div
                    key={index}
                    className="p-6 bg-soft-blue rounded-xl border border-blue-200"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-2xl text-blue-900">
                          {appointment.doctor}
                        </h3>
                        <p className="text-soft-gray text-lg">
                          {appointment.specialty}
                        </p>
                        <p className="text-blue-500 text-lg">
                          {appointment.date} às {appointment.time}
                        </p>
                      </div>
                      <Button className="bg-blue-500 hover:bg-blue-600 px-6 py-3 text-lg">
                        Lembrar
                      </Button>
                    </div>
                  </div>
                ))}
                <Button className="w-full bg-green-500 hover:bg-green-600 text-xl py-6 rounded-xl">
                  + Agendar Nova Consulta
                </Button>
              </CardContent>
            </Card>
          </div>
        );

      case "emergency":
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-5xl font-bold text-blue-900 mb-4">
                Contatos de Emergência
              </h1>
              <p className="text-2xl text-soft-blue">Contatos importantes</p>
            </div>

            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-900">
                  Contatos Importantes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {emergencyContacts.map((contact, index) => (
                  <div
                    key={index}
                    className="p-6 bg-red-50 rounded-xl border border-red-200"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-2xl text-red-900">
                          {contact.name}
                        </h3>
                        <p className="text-red-600 text-lg">
                          {contact.relation}
                        </p>
                        <p className="text-red-500 text-lg">{contact.phone}</p>
                      </div>
                      <Button className="bg-red-500 hover:bg-red-600 px-6 py-3 text-lg">
                        <Phone className="h-6 w-6 mr-2" />
                        Ligar
                      </Button>
                    </div>
                  </div>
                ))}
                <Button className="w-full bg-green-500 hover:bg-green-600 text-xl py-6 rounded-xl">
                  + Adicionar Contato
                </Button>
              </CardContent>
            </Card>
          </div>
        );

      case "profile":
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h1 className="text-5xl font-bold text-blue-900 mb-4">
                Meu Perfil
              </h1>
              <p className="text-2xl text-soft-blue">Suas informações</p>
            </div>

            <Card className="bg-white shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-blue-900">
                  Informações Pessoais
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="w-32 h-32 bg-blue-200 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <User className="h-16 w-16 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-3xl text-blue-900">
                    Maria Silva
                  </h3>
                  <p className="text-soft-gray text-xl">65 anos</p>
                </div>

                <div className="space-y-4">
                  <Button className="w-full bg-blue-500 hover:bg-blue-600 text-xl py-6 rounded-xl">
                    <Settings className="h-6 w-6 mr-3" />
                    Configurações
                  </Button>
                  <Button className="w-full bg-green-500 hover:bg-green-600 text-xl py-6 rounded-xl">
                    <Heart className="h-6 w-6 mr-3" />
                    Histórico de Saúde
                  </Button>
                  <Button className="w-full bg-purple-500 hover:bg-purple-600 text-xl py-6 rounded-xl">
                    <Shield className="h-6 w-6 mr-3" />
                    Segurança
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  // Show loading state during hydration
  if (!isClient || activeTab === null) {
    return (
      <div className="min-h-screen bg-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-6 animate-pulse"></div>
          <p className="text-blue-700 text-2xl font-semibold">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-blue-50">
      {/* Header */}
      <header className="bg-blue-600 text-white p-6 shadow-lg">
        <div className="max-w-md mx-auto">
          <h1 className="text-4xl font-bold text-center mb-2">Remédios</h1>
          <p className="text-center text-blue-100 text-xl">
            Seu assistente de saúde
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto p-6 pb-28">{renderContent()}</main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-blue-200">
        <div className="max-w-md mx-auto flex justify-around p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center p-4 rounded-xl transition-colors min-w-[80px] ${
                  activeTab === item.id
                    ? `${item.color} text-white shadow-lg`
                    : "text-gray-600 hover:bg-blue-50"
                }`}
              >
                <Icon className="h-10 w-10 mb-2" />
                <span className="text-sm font-semibold">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
