import React, { useState } from 'react';
import { Eye, EyeOff, LogOut, X } from 'lucide-react';
import { UserAccount } from '@/types/media';

interface AuthModalProps {
  isOpen: boolean;
  darkMode: boolean;
  currentUser: UserAccount | null;
  onClose: () => void;
  onLoginAsAdmin: () => void;
  onLoginAsUser: (name: string) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  darkMode,
  currentUser,
  onClose,
  onLoginAsAdmin,
  onLoginAsUser,
  onLogout,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    const isAdminEmail =
      cleanEmail === 'flarrowandmoreweb@gmail.com' ||
      cleanEmail === 'admin@mistletoehearth.app';

    if (isAdminEmail) {
      onLoginAsAdmin();
    } else {
      const displayName =
        name.trim() || (cleanEmail ? cleanEmail.split('@')[0] : 'Usuario');
      onLoginAsUser(displayName);
    }
    setName('');
    setEmail('');
    setPassword('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-md rounded-3xl border p-6 space-y-4 shadow-2xl ${
          darkMode
            ? 'bg-[#16201B] border-[#27362E] text-[#EFECE6]'
            : 'bg-white border-[#E9E2D5] text-[#1E2923]'
        }`}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif-title text-2xl font-bold">
            {currentUser
              ? 'Sesión activa'
              : mode === 'login'
              ? 'Iniciar sesión'
              : 'Crear cuenta'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {currentUser ? (
          <div className="space-y-4">
            <p className="text-sm">
              Conectado como <strong>{currentUser.name}</strong>{' '}
              {currentUser.isAdmin ? '(Administradora)' : '(Usuario)'}.
            </p>
            <button
              type="button"
              onClick={() => {
                onLogout();
                onClose();
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-red-600 text-white text-xs font-bold"
            >
              <LogOut className="w-4 h-4" /> Cerrar sesión
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 rounded-xl bg-black/5 dark:bg-white/10 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`py-2 rounded-lg transition-colors ${
                  mode === 'login'
                    ? darkMode
                      ? 'bg-[#16201B] text-white shadow-2xs'
                      : 'bg-white text-[#1E2923] shadow-2xs'
                    : 'text-slate-500'
                }`}
              >
                Iniciar sesión
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`py-2 rounded-lg transition-colors ${
                  mode === 'register'
                    ? darkMode
                      ? 'bg-[#16201B] text-white shadow-2xs'
                      : 'bg-white text-[#1E2923] shadow-2xs'
                    : 'text-slate-500'
                }`}
              >
                Crear cuenta
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {mode === 'register' && (
                <div className="space-y-1">
                  <label className="block text-xs font-bold">Nombre</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Tu nombre"
                    required
                    className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-transparent px-3.5 py-2.5 text-xs sm:text-sm"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-xs font-bold">Correo electrónico</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="correo@ejemplo.com"
                  required
                  className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-transparent px-3.5 py-2.5 text-xs sm:text-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold">Contraseña</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 6 caracteres"
                    minLength={6}
                    required
                    className="w-full rounded-xl border border-black/15 dark:border-white/15 bg-transparent px-3.5 py-2.5 pr-10 text-xs sm:text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    aria-label="Mostrar u ocultar contraseña"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#9E2A2B] hover:bg-[#822021] text-white text-xs sm:text-sm font-bold transition-colors"
              >
                Entrar
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};