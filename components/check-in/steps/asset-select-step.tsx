'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useCheckInStore } from '@/stores/checkin-store';
import { getAssetsByClient } from '@/data/mock-assets';
import type { Activo } from '@/types';
import { Car, Wrench, Cog, Plus } from 'lucide-react';

interface AssetSelectStepProps {
  onNext: () => void;
  onPrev: () => void;
}

const TIPO_ICONS = {
  vehiculo: Car,
  maquinaria: Wrench,
  equipo: Cog,
  otro: Cog,
};

const TIPO_LABELS = {
  vehiculo: 'Vehículo',
  maquinaria: 'Maquinaria',
  equipo: 'Equipo',
  otro: 'Otro',
};

export function AssetSelectStep({ onNext, onPrev }: AssetSelectStepProps) {
  const selectedClient = useCheckInStore((state) => state.selectedClient);
  const setSelectedAsset = useCheckInStore((state) => state.setSelectedAsset);
  const selectedAsset = useCheckInStore((state) => state.selectedAsset);
  const [clientAssets, setClientAssets] = useState<Activo[]>([]);

  useEffect(() => {
    if (selectedClient) {
      const assets = getAssetsByClient(selectedClient.id);
      setClientAssets(assets);
    }
  }, [selectedClient]);

  const handleSelectAsset = (asset: Activo) => {
    setSelectedAsset(asset);
  };

  const handleContinue = () => {
    if (selectedAsset) {
      onNext();
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Seleccionar Activo</h2>
        <p className="text-muted-foreground">
          Activos de: {selectedClient?.nombre}
        </p>

        {/* Asset list */}
        {clientAssets.length > 0 ? (
          <div className="space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {clientAssets.map((asset) => {
              const Icon = TIPO_ICONS[asset.tipo];
              const isSelected = selectedAsset?.id === asset.id;
              return (
                <Card
                  key={asset.id}
                  className={`p-4 cursor-pointer transition-all duration-300 glass-card ${
                    isSelected
                      ? 'border-red-500/50 bg-red-500/5 shadow-[0_0_20px_rgba(239,68,68,0.05)]'
                      : 'hover:bg-red-500/10 hover:border-red-500/30'
                  }`}
                  onClick={() => handleSelectAsset(asset)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${isSelected ? 'bg-red-500/10 border border-red-500/20' : 'bg-white/[0.03] border border-white/[0.06]'}`}>
                        <Icon className="h-5 w-5 text-red-400" />
                      </div>
                      <div>
                        <p className="font-medium text-white">{asset.nombre}</p>
                        <p className="text-sm text-muted-foreground">
                          {asset.tipo === 'vehiculo' && asset.placa && `Placa: ${asset.placa}`}
                          {asset.tipo === 'vehiculo' && asset.marca && asset.modelo && ` - ${asset.marca} ${asset.modelo}`}
                          {asset.tipo === 'maquinaria' && asset.numeroSerie && `Serie: ${asset.numeroSerie}`}
                          {asset.tipo === 'equipo' && asset.numeroSerie && `Serie: ${asset.numeroSerie}`}
                        </p>
                      </div>
                    </div>
                    <Badge variant="secondary" className={isSelected ? 'bg-red-500 hover:bg-red-600 shadow-md shadow-red-500/20 text-white' : 'bg-white/[0.05] hover:bg-white/[0.1] text-neutral-300'}>
                      {isSelected ? 'Seleccionado' : TIPO_LABELS[asset.tipo]}
                    </Badge>
                  </div>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-10 px-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center mx-auto mb-4">
              <Car className="h-8 w-8 text-neutral-600" />
            </div>
            <p className="text-neutral-400 font-medium">Este cliente no tiene activos registrados</p>
            <p className="text-sm text-neutral-600 mt-1">Crea un nuevo activo para continuar</p>
            <Button variant="outline" className="mt-6 border-dashed border-white/[0.1] hover:border-red-500/50 hover:bg-red-500/5 text-neutral-400 hover:text-red-400 transition-all duration-300 glass-button" disabled>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Activo (Próximamente)
            </Button>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-4 border-t border-white/[0.04]">
        <Button variant="outline" onClick={onPrev} className="glass-button min-w-32">
          Atrás
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!selectedAsset}
          className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20 min-w-32 transition-all duration-300"
        >
          Continuar
        </Button>
      </div>
    </div>
  );
}