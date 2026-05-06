'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCRMStore } from '@/stores/crm-store';
import { useCheckInStore } from '@/stores/checkin-store';
import type { Cliente } from '@/types';
import { Search, Plus, User, Building } from 'lucide-react';
import { ClientForm } from './client-form';

interface ClientSearchStepProps {
  onNext: () => void;
}

export function ClientSearchStep({ onNext }: ClientSearchStepProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Cliente[]>([]);
  const [showNewClientForm, setShowNewClientForm] = useState(false);
  
  // CRM Store
  const initialize = useCRMStore((state) => state.initialize);
  const searchClients = useCRMStore((state) => state.searchClients);
  const setSelectedClient = useCheckInStore((state) => state.setSelectedClient);
  const selectedClient = useCheckInStore((state) => state.selectedClient);

  // Initialize CRM store on mount
  useEffect(() => {
    initialize();
  }, [initialize]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.length >= 2) {
      const results = searchClients(query);
      setSearchResults(results.slice(0, 5));
    } else {
      setSearchResults([]);
    }
  };

  const handleSelectClient = (client: Cliente) => {
    setSelectedClient(client);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleContinue = () => {
    if (selectedClient) {
      onNext();
    }
  };

  const handleNewClientSuccess = () => {
    setShowNewClientForm(false);
  };

  return (
    <div className="space-y-6">
      {!showNewClientForm ? (
        <>
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Buscar Cliente</h2>
            
            {/* Search input */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre, documento o teléfono..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 bg-white/[0.03] border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white placeholder:text-neutral-600 transition-all duration-300"
              />
            </div>

            {/* Search results */}
            {searchResults.length > 0 && (
              <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
                {searchResults.map((client) => (
                  <Card
                    key={client.id}
                    className="p-4 cursor-pointer hover:bg-red-500/10 hover:border-red-500/30 transition-all duration-300 glass-card"
                    onClick={() => handleSelectClient(client)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center">
                          {client.tipo === 'persona' ? (
                            <User className="h-5 w-5 text-red-400" />
                          ) : (
                            <Building className="h-5 w-5 text-red-400" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-white">{client.nombre}</p>
                          <p className="text-sm text-muted-foreground">
                            {client.documentoTipo}: {client.documento}
                          </p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-white/[0.05] hover:bg-white/[0.1] text-neutral-300">
                        {client.tipo === 'persona' ? 'Persona' : 'Empresa'}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {/* Empty state when searching but no results */}
            {searchQuery.length >= 2 && searchResults.length === 0 && !selectedClient && (
              <div className="text-center py-10 px-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-4">
                  <Search className="h-8 w-8 text-neutral-600" />
                </div>
                <p className="text-neutral-400 font-medium">No se encontraron clientes</p>
                <p className="text-sm text-neutral-600 mt-1">Intenta con otro término o crea un cliente nuevo</p>
              </div>
            )}

            {/* Selected client */}
            {selectedClient && (
              <Card className="p-4 border-red-500/50 bg-red-500/5 shadow-[0_0_20px_rgba(239,68,68,0.05)] glass-card animate-in fade-in duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                      {selectedClient.tipo === 'persona' ? (
                        <User className="h-5 w-5 text-red-400" />
                      ) : (
                        <Building className="h-5 w-5 text-red-400" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-white">{selectedClient.nombre}</p>
                      <p className="text-sm text-muted-foreground">
                        {selectedClient.telefono}
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-red-500 hover:bg-red-600 shadow-md shadow-red-500/20 text-white">Seleccionado</Badge>
                </div>
              </Card>
            )}

            {/* New client button */}
            {!selectedClient && (
              <Button
                variant="outline"
                className="w-full h-14 border-dashed border-white/[0.1] hover:border-red-500/50 hover:bg-red-500/5 text-neutral-400 hover:text-red-400 transition-all duration-300 glass-button animate-in fade-in duration-300"
                onClick={() => setShowNewClientForm(true)}
              >
                <Plus className="h-5 w-5 mr-2" />
                Crear Nuevo Cliente
              </Button>
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-end pt-4 border-t border-white/[0.04]">
            <Button
              onClick={handleContinue}
              disabled={!selectedClient}
              className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20 min-w-32 transition-all duration-300"
            >
              Continuar
            </Button>
          </div>
        </>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-white">Nuevo Cliente</h2>
            <Button
              variant="outline"
              onClick={() => setShowNewClientForm(false)}
              className="glass-button"
            >
              Volver
            </Button>
          </div>
          <ClientForm onSuccess={handleNewClientSuccess} />
        </div>
      )}
    </div>
  );
}