'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useCheckOutStore } from '@/stores/checkout-store';
import { Star, MessageSquare } from 'lucide-react';

interface SatisfactionSurveyStepProps {
  onComplete: () => void;
  onPrev: () => void;
}

export function SatisfactionSurveyStep({ onComplete, onPrev }: SatisfactionSurveyStepProps) {
  const setSatisfaccionRating = useCheckOutStore((state) => state.setSatisfaccionRating);
  const setSatisfaccionComentario = useCheckOutStore((state) => state.setSatisfaccionComentario);
  const satisfaccionRating = useCheckOutStore((state) => state.satisfaccionRating);
  
  const [rating, setRating] = useState(satisfaccionRating);
  const [comentario, setComentario] = useState('');

  const handleRating = (value: number) => {
    setRating(value);
    setSatisfaccionRating(value);
  };

  const handleComentario = (value: string) => {
    setComentario(value);
    setSatisfaccionComentario(value);
  };

  const handleSkip = () => {
    onComplete();
  };

  const handleSubmit = () => {
    onComplete();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <MessageSquare className="h-5 w-5 text-red-400" />
        <h2 className="text-xl font-semibold text-white">Encuesta de Satisfacción</h2>
      </div>

      <Card className="p-4 glass-card">
        <p className="text-sm text-muted-foreground mb-4">
          ¿Cómo fue su experiencia con nuestro servicio? (opcional)
        </p>

        {/* Star rating */}
        <div className="mb-4">
          <label className="text-sm text-muted-foreground mb-2 block">Calificación</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => handleRating(star)}
                className="p-1 hover:scale-110 transition-transform"
              >
                <Star
                  className={`h-6 w-6 ${
                    star <= rating ? 'fill-yellow-500 text-yellow-500' : 'text-muted-foreground'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div className="mb-4">
          <label className="text-sm text-muted-foreground mb-2 block">Comentario (opcional)</label>
          <Input
            placeholder="¿Qué podemos mejorar?"
            value={comentario}
            onChange={(e) => handleComentario(e.target.value)}
          />
        </div>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrev} className="glass-button">
          Atrás
        </Button>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={handleSkip}>
            Omitir
          </Button>
          <Button onClick={handleSubmit} className="bg-red-500 hover:bg-purple-600">
            Finalizar
          </Button>
        </div>
      </div>
    </div>
  );
}