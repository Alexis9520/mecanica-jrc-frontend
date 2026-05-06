'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useRouter } from 'next/navigation';
import { useNotificationsStore } from '@/stores/notifications-store';
import type { TipoNotificacion } from '@/types';
import {
  getNotificationIcon,
  getNotificationTypeLabel,
  getNotificationPriorityColor,
  formatNotificationTime,
} from '@/lib/facturacion-helpers';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  FileText,
  AlertTriangle,
  Package,
  ClipboardList,
  Bell,
  CheckCheck,
  Trash2,
  Eye,
  Filter,
} from 'lucide-react';
import { TIPOS_NOTIFICACION_LIST } from '@/lib/constants';
import { toast } from 'sonner';

const iconMap = {
  cotizacion_pendiente: FileText,
  factura_vencida: AlertTriangle,
  stock_bajo: Package,
  orden_asignada: ClipboardList,
};

export default function NotificacionesPage() {
  const router = useRouter();
  const {
    notifications,
    initialize,
    initialized,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    getUnreadCount,
  } = useNotificationsStore();

  const [filterTipo, setFilterTipo] = useState<TipoNotificacion | 'all'>('all');
  const [filterRead, setFilterRead] = useState<'all' | 'unread' | 'read'>('all');

  // Initialize store
  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialized, initialize]);

  // Apply filters
  const filteredNotifications = notifications.filter((notification) => {
    // Tipo filter
    if (filterTipo !== 'all' && notification.tipo !== filterTipo) {
      return false;
    }

    // Read filter
    if (filterRead === 'unread' && notification.leida) return false;
    if (filterRead === 'read' && !notification.leida) return false;

    return true;
  });

  // Sort by fechaCreacion descending
  const sortedNotifications = [...filteredNotifications].sort(
    (a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime()
  );

  // Handle click - mark as read and navigate
  const handleClick = (notification: typeof notifications[0]) => {
    if (!notification.leida) {
      markAsRead(notification.id);
    }
    if (notification.accionUrl) {
      router.push(notification.accionUrl);
    }
  };

  // Handle mark all as read
  const handleMarkAllRead = () => {
    markAllAsRead();
    toast.success('Todas las notificaciones marcadas como leídas');
  };

  // Handle delete
  const handleDelete = (id: string) => {
    deleteNotification(id);
    toast.success('Notificación eliminada');
  };

  const unreadCount = getUnreadCount();

  return (
    <div className="space-y-4 p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          <h2 className="text-xl font-semibold">Notificaciones</h2>
          {unreadCount > 0 && (
            <Badge variant="destructive" className="ml-2">
              {unreadCount}
            </Badge>
          )}
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
            <CheckCheck className="h-4 w-4 mr-2" />
            Marcar todas como leídas
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <Select
          value={filterTipo}
          onValueChange={(value) =>
            setFilterTipo(value as TipoNotificacion | 'all')
          }
        >
          <SelectTrigger className="w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Tipo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            {TIPOS_NOTIFICACION_LIST.map((tipo) => (
              <SelectItem key={tipo} value={tipo}>
                {getNotificationTypeLabel(tipo)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={filterRead}
          onValueChange={(value) => setFilterRead(value as 'all' | 'unread' | 'read')}
        >
          <SelectTrigger className="w-[140px]">
            <Eye className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            <SelectItem value="unread">No leídas</SelectItem>
            <SelectItem value="read">Leídas</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Notifications List */}
      <div className="space-y-2">
        {sortedNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-4 py-12">
            <Bell className="h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground">
              No hay notificaciones con los filtros seleccionados
            </p>
          </div>
        ) : (
          sortedNotifications.map((notification) => {
            const IconComponent = iconMap[notification.tipo];
            const priorityColor = getNotificationPriorityColor(notification.prioridad);

            return (
              <div
                key={notification.id}
                className={`flex items-start gap-4 rounded-lg border p-4 transition-colors cursor-pointer hover:bg-muted/50 ${
                  !notification.leida ? 'bg-red-500/5 border-red-500/20' : ''
                }`}
                onClick={() => handleClick(notification)}
              >
                {/* Icon */}
                <div className={`rounded-md p-2 bg-muted ${priorityColor}`}>
                  <IconComponent className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <p className="font-medium">{notification.titulo}</p>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {notification.mensaje}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge
                        variant="outline"
                        className={priorityColor}
                      >
                        {notification.prioridad === 'info' ? 'Info' :
                         notification.prioridad === 'warning' ? 'Advertencia' : 'Urgente'}
                      </Badge>
                      {!notification.leida && (
                        <Badge variant="default" className="bg-red-500">
                          Nueva
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <span>{getNotificationTypeLabel(notification.tipo)}</span>
                    <span>•</span>
                    <span>{formatNotificationTime(notification.fechaCreacion)}</span>
                    {notification.fechaLeida && (
                      <>
                        <span>•</span>
                        <span>
                          Leída: {format(new Date(notification.fechaLeida), 'dd MMM HH:mm', {
                            locale: es,
                          })}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 shrink-0">
                  {!notification.leida && (
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        markAsRead(notification.id);
                        toast.success('Notificación marcada como leída');
                      }}
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(notification.id);
                    }}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 text-sm">
        {TIPOS_NOTIFICACION_LIST.map((tipo) => (
          <div key={tipo} className="rounded-lg border p-3">
            <p className="text-muted-foreground">{getNotificationTypeLabel(tipo)}</p>
            <p className="font-medium text-lg">
              {notifications.filter((n) => n.tipo === tipo).length}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}