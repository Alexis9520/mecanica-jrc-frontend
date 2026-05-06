'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useNotificationsStore } from '@/stores/notifications-store';
import {
  getNotificationIcon,
  getNotificationPriorityColor,
  formatNotificationTime,
} from '@/lib/facturacion-helpers';
import type { TipoNotificacion } from '@/types';
import {
  Bell,
  FileText,
  AlertTriangle,
  Package,
  ClipboardList,
  CheckCheck,
} from 'lucide-react';

const iconMap: Record<TipoNotificacion, React.ComponentType<{ className?: string }>> = {
  cotizacion_pendiente: FileText,
  factura_vencida: AlertTriangle,
  stock_bajo: Package,
  orden_asignada: ClipboardList,
};

export function NotificationsDropdown() {
  const router = useRouter();
  const {
    notifications,
    initialize,
    initialized,
    markAsRead,
    markAllAsRead,
    getUnreadCount,
  } = useNotificationsStore();

  // Initialize store
  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialized, initialize]);

  const unreadCount = getUnreadCount();

  // Get recent unread notifications (max 5)
  const recentNotifications = notifications
    .filter((n) => !n.leida)
    .sort((a, b) => new Date(b.fechaCreacion).getTime() - new Date(a.fechaCreacion).getTime())
    .slice(0, 5);

  // Handle notification click
  const handleNotificationClick = (notificationId: string, actionUrl?: string) => {
    markAsRead(notificationId);
    if (actionUrl) {
      router.push(actionUrl);
    }
  };

  // Handle mark all as read
  const handleMarkAllRead = () => {
    markAllAsRead();
  };

  // Handle view all
  const handleViewAll = () => {
    router.push('/notificaciones');
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="relative rounded-md p-2 hover:bg-accent focus:bg-accent focus:outline-none">
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </Badge>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel className="flex items-center justify-between">
          <span>Notificaciones</span>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllRead}
              className="text-xs text-red-400 hover:text-red-500 flex items-center gap-1"
            >
              <CheckCheck className="h-3 w-3" />
              Marcar todas
            </button>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {recentNotifications.length === 0 ? (
          <div className="px-2 py-4 text-center text-sm text-muted-foreground">
            No hay notificaciones nuevas
          </div>
        ) : (
          recentNotifications.map((notification) => {
            const IconComponent = iconMap[notification.tipo];
            const priorityColor = getNotificationPriorityColor(notification.prioridad);

            return (
              <DropdownMenuItem
                key={notification.id}
                className="cursor-pointer p-3"
                onClick={() => handleNotificationClick(notification.id, notification.accionUrl)}
              >
                <div className="flex items-start gap-3">
                  <div className={`rounded-md p-1.5 bg-muted shrink-0 ${priorityColor}`}>
                    <IconComponent className="h-3.5 w-3.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{notification.titulo}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {notification.mensaje.slice(0, 50)}...
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {formatNotificationTime(notification.fechaCreacion)}
                    </p>
                  </div>
                  {notification.prioridad === 'urgent' && (
                    <Badge variant="destructive" className="shrink-0 text-xs">
                      Urgente
                    </Badge>
                  )}
                </div>
              </DropdownMenuItem>
            );
          })
        )}

        <DropdownMenuSeparator />
        <DropdownMenuItem
          className="text-center text-red-400 cursor-pointer"
          onClick={handleViewAll}
        >
          Ver todas ({notifications.length})
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}