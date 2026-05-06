'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useCheckInStore } from '@/stores/checkin-store';
import { ORDER_PRIORITIES } from '@/lib/constants';
import { User, Building, Car, Wrench, Cog, CheckCircle } from 'lucide-react';

interface ConfirmationStepProps {
  onComplete: () => void;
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

export function ConfirmationStep({ onComplete, onPrev }: ConfirmationStepProps) {
  const selectedClient = useCheckInStore((state) => state.selectedClient);
  const selectedAsset = useCheckInStore((state) => state.selectedAsset);
  const motivoIngreso = useCheckInStore((state) => state.motivoIngreso);
  const descripcionProblema = useCheckInStore((state) => state.descripcionProblema);
  const prioridad = useCheckInStore((state) => state.prioridad);
  const checklistInicial = useCheckInStore((state) => state.checklistInicial);

  // Client and asset are stored directly in the check-in store
  const client = selectedClient;
  const asset = selectedAsset;

  const priorityConfig = ORDER_PRIORITIES[prioridad];
  const checkedItems = checklistInicial.filter(item => item.checked);

  const handleComplete = () => {
    onComplete();
  };

  if (!client || !asset) {
    return (
      <div className="space-y-6">
        <p className="text-red-500">Error: Cliente o activo no seleccionado</p>
        <Button variant="outline" onClick={onPrev} className="glass-button">
          Volver
        </Button>
      </div>
    );
  }

  const AssetIcon = TIPO_ICONS[asset.tipo];

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Confirmar Orden</h2>
        <p className="text-muted-foreground">
          Revisa los datos antes de crear la orden
        </p>
      </div>

      {/* Summary Card */}
      <Card className="p-6 glass-card animate-in fade-in slide-in-from-bottom-2 duration-300 border-white/[0.06]">
        {/* Cliente */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            {client.tipo === 'persona' ? (
              <User className="h-5 w-5 text-red-400" />
            ) : (
              <Building className="h-5 w-5 text-red-400" />
            )}
            <h3 className="text-sm font-semibold text-white">Cliente</h3>
          </div>
          <div className="pl-7 space-y-1">
            <p className="font-medium text-white">{client.nombre}</p>
            <p className="text-sm text-muted-foreground">
              {client.documentoTipo}: {client.documento}
            </p>
            <p className="text-sm text-muted-foreground">{client.telefono}</p>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Activo */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <AssetIcon className="h-5 w-5 text-red-400" />
            <h3 className="text-sm font-semibold text-white">Activo</h3>
          </div>
          <div className="pl-7 space-y-1">
            <p className="font-medium text-white">{asset.nombre}</p>
            <p className="text-sm text-muted-foreground">
              {asset.tipo === 'vehiculo' && asset.placa && `Placa: ${asset.placa}`}
              {asset.tipo === 'vehiculo' && asset.marca && asset.modelo && 
                ` - ${asset.marca} ${asset.modelo} ${asset.anio || ''}`
              }
              {asset.tipo === 'maquinaria' && asset.numeroSerie && `Serie: ${asset.numeroSerie}`}
              {asset.tipo === 'equipo' && asset.numeroSerie && `Serie: ${asset.numeroSerie}`}
            </p>
            <Badge variant="secondary">{TIPO_LABELS[asset.tipo]}</Badge>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Problema */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-white">Problema</h3>
          <div className="space-y-2">
            <div>
              <p className="text-xs text-muted-foreground uppercase">Motivo</p>
              <p className="text-sm text-white">{motivoIngreso}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase">Descripción</p>
              <p className="text-sm text-white">{descripcionProblema}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`${priorityConfig.bgColor} ${priorityConfig.color}`}>
                Prioridad: {priorityConfig.label}
              </Badge>
            </div>
          </div>
        </div>

        <Separator className="my-4" />

        {/* Checklist */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-red-400" />
            <h3 className="text-sm font-semibold text-white">
              Checklist Inicial ({checkedItems.length}/{checklistInicial.length})
            </h3>
          </div>
          <div className="pl-7 space-y-1">
            {checkedItems.map((item) => (
              <div key={item.id} className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-green-400 mt-0.5" />
                <div>
                  <p className="text-sm text-white">{item.item}</p>
                  {item.observacion && (
                    <p className="text-xs text-muted-foreground">{item.observacion}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between pt-4 border-t border-white/[0.04]">
        <Button variant="outline" onClick={onPrev} className="glass-button min-w-32">
          Atrás
        </Button>
        <Button
          onClick={handleComplete}
          className="bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20 min-w-32 transition-all duration-300"
        >
          Crear Orden de Servicio
        </Button>
      </div>
    </div>
  );
}