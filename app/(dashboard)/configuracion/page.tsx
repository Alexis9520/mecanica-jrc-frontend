/**
 * Configuracion Page
 * Admin-only settings with full user CRUD
 * Based on MEGA_PLAN.md Section 13 - RBAC (Admin only)
 */

'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Settings, Users, Shield, Building2, Plus, MoreVertical, Edit, Trash2, UserX, UserCheck, Search, Mail, Phone, User, BadgeCheck } from 'lucide-react';
import { useUsuariosStore, useUsuarios, useUsuariosInitialized } from '@/stores/usuarios-store';
import { useIsAdmin } from '@/stores/auth-store';
import type { Usuario, UsuarioCreate, UsuarioUpdate, RolUsuario } from '@/types';
import { ROL_LABELS } from '@/types/enums';

// Initial state for new user form
const EMPTY_USER_FORM: UsuarioCreate = {
  nombre: '',
  apellido: '',
  email: '',
  telefono: '',
  rol: 'tecnico',
  activo: true,
};

export default function ConfiguracionPage() {
  // RBAC check - admin only
  const isAdmin = useIsAdmin();
  
  // Usuarios store
  const usuarios = useUsuarios();
  const initialized = useUsuariosInitialized();
  const initialize = useUsuariosStore((state) => state.initialize);
  const addUsuario = useUsuariosStore((state) => state.addUsuario);
  const updateUsuario = useUsuariosStore((state) => state.updateUsuario);
  const deleteUsuario = useUsuariosStore((state) => state.deleteUsuario);
  const toggleUsuarioActivo = useUsuariosStore((state) => state.toggleUsuarioActivo);
  const searchUsuarios = useUsuariosStore((state) => state.searchUsuarios);

  // Local state
  const [searchQuery, setSearchQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<Usuario | null>(null);
  const [formData, setFormData] = useState<UsuarioCreate>(EMPTY_USER_FORM);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Initialize store on mount
  useEffect(() => {
    if (!initialized) {
      initialize();
    }
  }, [initialized, initialize]);

  // Filtered users based on search
  const filteredUsuarios = searchQuery 
    ? searchUsuarios(searchQuery) 
    : usuarios;

  const activosCount = usuarios.filter(u => u.activo).length;

  // Form validation
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.nombre.trim()) {
      errors.nombre = 'Nombre es requerido';
    }
    if (!formData.apellido.trim()) {
      errors.apellido = 'Apellido es requerido';
    }
    if (!formData.email.trim()) {
      errors.email = 'Email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Email inválido';
    } else {
      // Check for duplicate email (excluding current user if editing)
      const existingUser = usuarios.find(u => 
        u.email.toLowerCase() === formData.email.toLowerCase() && 
        u.id !== editingUser?.id
      );
      if (existingUser) {
        errors.email = 'Este email ya está registrado';
      }
    }
    if (!formData.telefono.trim()) {
      errors.telefono = 'Teléfono es requerido';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Open dialog for new user
  const handleNewUser = () => {
    setEditingUser(null);
    setFormData(EMPTY_USER_FORM);
    setFormErrors({});
    setDialogOpen(true);
  };

  // Open dialog for editing user
  const handleEditUser = (user: Usuario) => {
    setEditingUser(user);
    setFormData({
      nombre: user.nombre,
      apellido: user.apellido,
      email: user.email,
      telefono: user.telefono,
      rol: user.rol,
      activo: user.activo,
    });
    setFormErrors({});
    setDialogOpen(true);
  };

  // Submit form (create or update)
  const handleSubmit = () => {
    if (!validateForm()) return;

    if (editingUser) {
      // Update existing user
      const updates: UsuarioUpdate = {
        nombre: formData.nombre,
        apellido: formData.apellido,
        email: formData.email,
        telefono: formData.telefono,
        rol: formData.rol,
        activo: formData.activo,
      };
      updateUsuario(editingUser.id, updates);
    } else {
      // Create new user
      addUsuario(formData);
    }

    setDialogOpen(false);
    setEditingUser(null);
    setFormData(EMPTY_USER_FORM);
  };

  // Delete user
  const handleDeleteUser = (user: Usuario) => {
    const result = deleteUsuario(user.id);
    if (!result.success) {
      // In a real app, show toast notification
      console.warn(result.message);
    }
  };

  // Toggle active status
  const handleToggleActive = (user: Usuario) => {
    toggleUsuarioActivo(user.id);
  };

  // Get role badge color
  const getRoleBadgeClass = (rol: RolUsuario): string => {
    switch (rol) {
      case 'admin': return 'bg-purple-500 text-white';
      case 'gerente': return 'bg-blue-500 text-white';
      case 'tecnico': return 'bg-green-500 text-white';
      case 'recepcionista': return 'bg-orange-500 text-white';
      default: return 'bg-slate-500 text-white';
    }
  };

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center h-[50vh]">
        <Card className="bg-slate-900 border-slate-800 max-w-md">
          <CardContent className="pt-6 text-center">
            <Shield className="h-12 w-12 text-red-400 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Acceso Restringido</h2>
            <p className="text-slate-400">
              Solo los administradores pueden acceder a esta sección.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Settings className="h-6 w-6 text-purple-400" />
        <div>
          <h1 className="text-2xl font-bold text-white">Configuración</h1>
          <p className="text-slate-400">Administra usuarios, roles y datos de la empresa</p>
        </div>
      </div>

      <Tabs defaultValue="usuarios" className="space-y-4">
        <TabsList className="bg-slate-900 border-slate-800">
          <TabsTrigger value="usuarios" className="data-[state=active]:bg-purple-500">
            <Users className="h-4 w-4 mr-2" />
            Usuarios
          </TabsTrigger>
          <TabsTrigger value="roles" className="data-[state=active]:bg-purple-500">
            <Shield className="h-4 w-4 mr-2" />
            Roles y Permisos
          </TabsTrigger>
          <TabsTrigger value="empresa" className="data-[state=active]:bg-purple-500">
            <Building2 className="h-4 w-4 mr-2" />
            Empresa
          </TabsTrigger>
        </TabsList>

        <TabsContent value="usuarios" className="space-y-4">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-400" />
                  <div>
                    <p className="text-xs text-slate-400">Total Usuarios</p>
                    <p className="text-xl font-bold text-white">{usuarios.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-5 w-5 text-green-400" />
                  <div>
                    <p className="text-xs text-slate-400">Usuarios Activos</p>
                    <p className="text-xl font-bold text-white">{activosCount}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-purple-400" />
                  <div>
                    <p className="text-xs text-slate-400">Roles</p>
                    <p className="text-xl font-bold text-white">4</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Users List */}
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle className="text-white">Usuarios del Sistema</CardTitle>
                  <CardDescription className="text-slate-400">
                    Gestiona usuarios y sus roles asignados
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                    <Input
                      placeholder="Buscar usuario..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9 w-[200px] bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                    />
                  </div>
                  {/* New User Button */}
                  <Button
                    onClick={handleNewUser}
                    className="bg-purple-600 hover:bg-purple-700 text-white"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Nuevo Usuario
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {filteredUsuarios.length === 0 ? (
                  <div className="text-center py-8 text-slate-400">
                    <Users className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No se encontraron usuarios</p>
                  </div>
                ) : (
                  filteredUsuarios.map(user => (
                    <div 
                      key={user.id} 
                      className="flex items-center justify-between p-3 rounded-lg bg-slate-800 border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                          user.activo ? 'bg-purple-500' : 'bg-slate-600'
                        }`}>
                          {user.nombre.charAt(0)}{user.apellido.charAt(0)}
                        </div>
                        <div>
                          <p className="text-white font-medium">
                            {user.nombre} {user.apellido}
                            {!user.activo && (
                              <span className="text-slate-500 text-sm ml-2">(Inactivo)</span>
                            )}
                          </p>
                          <p className="text-slate-400 text-sm">{user.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getRoleBadgeClass(user.rol)}`}>
                          {ROL_LABELS[user.rol]}
                        </span>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon-sm" className="text-slate-400 hover:text-white">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-slate-800 border-slate-700">
                            <DropdownMenuItem 
                              onClick={() => handleEditUser(user)}
                              className="text-slate-300 focus:bg-slate-700 focus:text-white"
                            >
                              <Edit className="h-4 w-4 mr-2" />
                              Editar
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleToggleActive(user)}
                              className="text-slate-300 focus:bg-slate-700 focus:text-white"
                            >
                              {user.activo ? (
                                <>
                                  <UserX className="h-4 w-4 mr-2" />
                                  Desactivar
                                </>
                              ) : (
                                <>
                                  <UserCheck className="h-4 w-4 mr-2" />
                                  Activar
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => handleDeleteUser(user)}
                              className="text-red-400 focus:bg-slate-700 focus:text-red-300"
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Eliminar
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles" className="space-y-4">
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Roles y Permisos</CardTitle>
              <CardDescription className="text-slate-400">
                Define qué módulos puede acceder cada rol
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { rol: 'admin', label: 'Administrador', color: 'purple', descripcion: 'Acceso completo a todos los módulos' },
                  { rol: 'gerente', label: 'Gerente', color: 'blue', descripcion: 'Acceso a operativo, CRM, inventario, dashboard y facturación' },
                  { rol: 'tecnico', label: 'Técnico', color: 'green', descripcion: 'Solo kanban (órdenes asignadas) y ver stock' },
                  { rol: 'recepcionista', label: 'Recepcionista', color: 'orange', descripcion: 'Check-in, Check-out, CRM y facturación' },
                ].map(role => (
                  <div key={role.rol} className="p-4 rounded-lg bg-slate-800 border-slate-700">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className={`h-5 w-5 text-${role.color}-400`} />
                      <h3 className="text-white font-medium">{role.label}</h3>
                    </div>
                    <p className="text-slate-400 text-sm">{role.descripcion}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="empresa" className="space-y-4">
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Datos de la Empresa</CardTitle>
              <CardDescription className="text-slate-400">
                Información que aparecerá en documentos y facturas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 text-slate-300">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-400">Nombre</p>
                    <p className="text-white">Taller Mecánico Demo</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">RUC</p>
                    <p className="text-white">20123456789</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Dirección</p>
                    <p className="text-white">Av. Industrial 123, Lima</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Teléfono</p>
                    <p className="text-white">+51 1 234-5678</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <p className="text-white">contacto@taller-demo.com</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Logo</p>
                    <p className="text-slate-400 italic">No configurado</p>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-4">
                  * Estos datos son mock. En producción, se guardarían en base de datos.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create/Edit User Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-slate-900 border-slate-700 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingUser ? 'Editar Usuario' : 'Nuevo Usuario'}
            </DialogTitle>
            <DialogDescription className="text-slate-400">
              {editingUser 
                ? 'Modifica los datos del usuario existente' 
                : 'Completa los datos para crear un nuevo usuario'}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Nombre */}
            <div className="space-y-2">
              <Label htmlFor="nombre" className="text-slate-300 flex items-center gap-2">
                <User className="h-4 w-4" />
                Nombre
              </Label>
              <Input
                id="nombre"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className={`bg-slate-800 border-slate-700 text-white ${formErrors.nombre ? 'border-red-500' : ''}`}
                placeholder="Juan"
              />
              {formErrors.nombre && (
                <p className="text-xs text-red-400">{formErrors.nombre}</p>
              )}
            </div>

            {/* Apellido */}
            <div className="space-y-2">
              <Label htmlFor="apellido" className="text-slate-300">
                Apellido
              </Label>
              <Input
                id="apellido"
                value={formData.apellido}
                onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                className={`bg-slate-800 border-slate-700 text-white ${formErrors.apellido ? 'border-red-500' : ''}`}
                placeholder="Pérez"
              />
              {formErrors.apellido && (
                <p className="text-xs text-red-400">{formErrors.apellido}</p>
              )}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-300 flex items-center gap-2">
                <Mail className="h-4 w-4" />
                Correo Electrónico
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`bg-slate-800 border-slate-700 text-white ${formErrors.email ? 'border-red-500' : ''}`}
                placeholder="usuario@mecanica.pe"
              />
              {formErrors.email && (
                <p className="text-xs text-red-400">{formErrors.email}</p>
              )}
            </div>

            {/* Telefono */}
            <div className="space-y-2">
              <Label htmlFor="telefono" className="text-slate-300 flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Teléfono
              </Label>
              <Input
                id="telefono"
                value={formData.telefono}
                onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                className={`bg-slate-800 border-slate-700 text-white ${formErrors.telefono ? 'border-red-500' : ''}`}
                placeholder="+51 999 888 777"
              />
              {formErrors.telefono && (
                <p className="text-xs text-red-400">{formErrors.telefono}</p>
              )}
            </div>

            {/* Rol */}
            <div className="space-y-2">
              <Label htmlFor="rol" className="text-slate-300 flex items-center gap-2">
                <BadgeCheck className="h-4 w-4" />
                Rol
              </Label>
              <select
                id="rol"
                value={formData.rol}
                onChange={(e) => setFormData({ ...formData, rol: e.target.value as RolUsuario })}
                className="w-full px-3 py-2 rounded-md bg-slate-800 border-slate-700 text-white focus:border-purple-500 focus:outline-none"
              >
                <option value="admin">Administrador</option>
                <option value="gerente">Gerente</option>
                <option value="tecnico">Técnico</option>
                <option value="recepcionista">Recepcionista</option>
              </select>
            </div>

            {/* Activo */}
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="activo"
                checked={formData.activo}
                onChange={(e) => setFormData({ ...formData, activo: e.target.checked })}
                className="rounded bg-slate-800 border-slate-700"
              />
              <Label htmlFor="activo" className="text-slate-300">
                Usuario activo (puede iniciar sesión)
              </Label>
            </div>
          </div>

          <DialogFooter className="bg-slate-800/50 border-slate-700">
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              className="bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleSubmit}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              {editingUser ? 'Guardar Cambios' : 'Crear Usuario'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}