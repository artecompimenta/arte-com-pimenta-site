
import React, { useRef, useState } from 'react';
import { useScroll, useSpring, motion, useTransform } from 'framer-motion';
import { ScrollStage } from '../components/ScrollSystem';
import { supabase } from '../supabaseClient';

export const ContatoView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 35, damping: 30 });
  const [submitted, setSubmitted] = useState(false);

  return (
    <div ref={containerRef} className="relative h-[1000vh]">
      <main className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden px-8 md:px-24">

        {/* CENA 1 — SILÊNCIO */}
        <ScrollStage progress={smoothProgress} range={[0, 0.2]}>
          <div className="text-center">
            <h1 className="font-headline text-4xl md:text-8xl text-pimenta-light tracking-tighter leading-none">
              Nem toda conversa <br /> deve acontecer.
            </h1>
          </div>
        </ScrollStage>

        {/* CENA 2 — CRITÉRIO */}
        <ScrollStage progress={smoothProgress} range={[0.2, 0.4]}>
          <div className="text-center max-w-4xl">
            <p className="font-conceptual text-2xl md:text-5xl text-pimenta-light leading-relaxed">
              Trabalhamos com quem prefere a <span className="text-pimenta-teal">clareza</span> ao volume.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 3 — ALINHAMENTO */}
        <ScrollStage progress={smoothProgress} range={[0.4, 0.6]}>
          <div className="text-center max-w-4xl">
            <p className="font-conceptual text-xl md:text-4xl text-pimenta-light opacity-60">
              Se você busca o atalho, <br className="hidden md:block" /> não somos o caminho.
            </p>
          </div>
        </ScrollStage>

        {/* CENA 4 — FORMULÁRIO (AUSTERITY) */}
        <ScrollStage progress={smoothProgress} range={[0.6, 0.9]}>
          <div className="w-full max-w-xl pointer-events-auto">
            {!submitted ? (
              <form onSubmit={async (e) => {
                e.preventDefault();
                const form = e.target as HTMLFormElement;
                const email = (form.elements[0] as HTMLInputElement).value;
                const message = (form.elements[1] as HTMLTextAreaElement).value;

                const { error } = await supabase
                  .from('contact_messages')
                  .insert([{ email, message }]);

                if (!error) {
                  setSubmitted(true);
                } else {
                  console.error('Error submitting form:', error);
                  alert('Ocorreu um erro ao enviar. Tente novamente.');
                }
              }} className="flex flex-col gap-16">
                <div className="border-b border-pimenta-light/20 focus-within:border-pimenta-teal transition-colors duration-1000">
                  <input type="email" required placeholder="EMAIL" className="w-full bg-transparent py-6 font-conceptual text-xl text-pimenta-light outline-none" />
                </div>
                <div className="flex flex-col gap-4">
                  <textarea rows={3} required placeholder="POR QUE AGORA?" className="w-full bg-pimenta-light/5 p-8 font-conceptual text-xl text-pimenta-light outline-none resize-none focus:bg-pimenta-light/10 transition-all duration-1000" />
                </div>
                <button type="submit" className="self-start px-16 py-6 border border-pimenta-light/20 font-headline text-xs tracking-[0.8em] uppercase text-pimenta-light hover:text-pimenta-teal hover:border-pimenta-teal transition-all duration-1000">
                  DECIDIR
                </button>
              </form>
            ) : (
              <div className="text-center">
                <p className="font-headline text-4xl text-pimenta-teal">Mensagem recebida.</p>
                <p className="font-conceptual text-xl text-pimenta-light/60 mt-4">Se houver alinhamento, entraremos em contato.</p>
              </div>
            )}
          </div>
        </ScrollStage>

        {/* CENA 5 — FECHAMENTO */}
        <ScrollStage progress={smoothProgress} range={[0.9, 1.0]}>
          <div className="text-center">
            <p className="font-headline text-3xl md:text-6xl text-pimenta-teal tracking-tighter opacity-20">
              Se houver alinhamento, respondemos.
            </p>
          </div>
        </ScrollStage>

      </main>
    </div>
  );
};
