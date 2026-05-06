'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/stores/auth-store';
import { Mail, Lock, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState('carlos.mendoza@mecanica.pe');
  const [password, setPassword] = useState('123456');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Small artificial delay to simulate network request
      await new Promise(resolve => setTimeout(resolve, 600));

      const success = login(email, password);
      
      if (success) {
        router.push('/kanban');
      } else {
        setError('Correo o contraseña incorrectos');
      }
    } catch (err) {
      setError('Ocurrió un error al intentar iniciar sesión');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="glass-card border-white/[0.06] shadow-2xl overflow-hidden relative">
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-red-500 to-red-600" />
      
      <CardHeader className="text-center space-y-4 pb-4 pt-8">
        {/* JRC Logo */}
        <div className="flex justify-center animate-scale-in">
          <div className="relative w-64 h-24">
            <Image
              src="/images/logo-jrc.jpg"
              alt="JRC Taller Automotriz"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 pt-2">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />
          <span className="text-xs text-neutral-500 uppercase tracking-widest">
            Sistema de Gestión
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />
        </div>
      </CardHeader>

      <CardContent className="pt-2 pb-8 px-6 sm:px-8">
        <form onSubmit={handleLogin} className="space-y-4 animate-fade-in">
          {error && (
            <div className="flex items-center gap-2 p-3 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-neutral-300">Correo Electrónico</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-neutral-500">
                <Mail className="h-4 w-4" />
              </div>
              <Input
                id="email"
                type="email"
                placeholder="usuario@mecanica.pe"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9 bg-white/[0.03] border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white placeholder:text-neutral-600"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-neutral-300">Contraseña</Label>
              <a href="#" className="text-xs text-red-400 hover:text-red-300 transition-colors">
                ¿Olvidaste tu contraseña?
              </a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-neutral-500">
                <Lock className="h-4 w-4" />
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-9 bg-white/[0.03] border-white/[0.06] focus:border-red-500/50 focus:ring-red-500/20 text-white placeholder:text-neutral-600"
                required
              />
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20 mt-6 h-11"
            disabled={isLoading}
          >
            {isLoading ? 'Iniciando sesión...' : 'Ingresar al sistema'}
          </Button>
        </form>

        {/* Footer */}
        <div className="pt-6 mt-6 border-t border-white/[0.04]">
          <div className="text-center text-[11px] text-neutral-500 space-y-1">
            <p>Demo Mode: usa cualquier correo de los mocks</p>
            <p>Contraseña universal: 123456</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}