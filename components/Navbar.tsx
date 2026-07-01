'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Crown } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black/90 backdrop-blur-xl border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 gold-gradient rounded-lg opacity-80 group-hover:opacity-100 transition-opacity" />
              <Crown className="w-5 h-5 text-black relative z-10" />
            </div>
            <span className="text-xl font-semibold tracking-tight">
              <span className="text-white">Eurasia</span>{' '}
              <span className="gold-text">Technology</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#program" className="nav-link text-sm font-medium">
              Программа
            </Link>
            <Link href="#modules" className="nav-link text-sm font-medium">
              Модули
            </Link>
            <Link href="#pricing" className="nav-link text-sm font-medium">
              Стоимость
            </Link>
            <Link href="#faq" className="nav-link text-sm font-medium">
              FAQ
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" className="text-white hover:text-gold-500">
                    Кабинет
                  </Button>
                </Link>
                <Button onClick={signOut} variant="outline" className="btn-outline-gold">
                  Выйти
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" className="text-white hover:text-gold-500">
                    Войти
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button className="btn-primary relative rounded-full px-6">
                    <span className="relative z-10">Записаться</span>
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button className="md:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-border">
          <div className="px-6 py-6 space-y-4">
            <Link
              href="#program"
              className="block text-white/80 hover:text-gold-500 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Программа
            </Link>
            <Link
              href="#modules"
              className="block text-white/80 hover:text-gold-500 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Модули
            </Link>
            <Link
              href="#pricing"
              className="block text-white/80 hover:text-gold-500 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Стоимость
            </Link>
            <Link
              href="#faq"
              className="block text-white/80 hover:text-gold-500 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              FAQ
            </Link>
            <div className="pt-4 border-t border-border space-y-3">
              {user ? (
                <>
                  <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full btn-outline-gold">
                      Кабинет
                    </Button>
                  </Link>
                  <Button onClick={signOut} variant="ghost" className="w-full text-white">
                    Выйти
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/auth/login" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full text-white">
                      Войти
                    </Button>
                  </Link>
                  <Link href="/auth/register" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full btn-primary">Записаться</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
