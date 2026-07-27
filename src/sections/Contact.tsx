import { motion } from "motion/react";
import {
  ArrowUpRight,
  FileText,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { WindowReveal } from "../components/WindowReveal";

const email = "millenalameri@hotmail.com";

function WindowButtons() {
  return (
    <div className="os-window-buttons" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

export function Contact() {
  return (
    <section
      id="contato"
      className="section-shell relative z-10 pb-20 pt-6 sm:pb-28 sm:pt-10"
    >
      <WindowReveal className="os-window overflow-hidden">
        <div className="os-titlebar">
          <WindowButtons />

          <span className="min-w-0 truncate font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-[var(--retro-ink)] sm:text-[10px]">
            /home/mia/connect.exe
          </span>

          <span className="font-mono text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--retro-accent-dark)]">
            ONLINE
          </span>
        </div>

        <div className="relative overflow-hidden bg-[var(--retro-accent)] p-4 sm:p-7 lg:p-10">
          <div
            aria-hidden="true"
            className="absolute left-8 top-8 h-16 w-16 rounded-full border-2 border-[var(--retro-ink)] opacity-10"
          />

          <Sparkles
            aria-hidden="true"
            size={40}
            className="absolute right-[8%] top-[8%] text-[var(--retro-ink)] opacity-15"
          />

          <Sparkles
            aria-hidden="true"
            size={25}
            className="absolute bottom-[12%] left-[7%] text-[var(--retro-ink)] opacity-15"
          />

          <motion.article
            initial={{
              opacity: 0,
              scale: 0.97,
              rotate: -0.5,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
              rotate: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.55,
              delay: 0.1,
            }}
            className="relative mx-auto max-w-[1180px] overflow-hidden rounded-2xl border-[3px] border-[var(--retro-ink)] bg-white text-[var(--retro-ink)] shadow-[10px_11px_0_var(--retro-shadow)]"
          >
            <div className="flex flex-col gap-4 border-b-[3px] border-[var(--retro-ink)] bg-[#fbfaf5] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[var(--retro-ink)] bg-[var(--retro-accent)] shadow-[3px_3px_0_rgba(34,40,44,0.22)]">
                  <Mail size={20} />
                </div>

                <div>
                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] opacity-40">
                    New message
                  </p>

                  <h2 className="font-mono text-sm font-extrabold uppercase tracking-[0.08em] sm:text-base">
                    CONTACT-ME.LETTER
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-[8px] font-bold uppercase tracking-[0.1em] opacity-45">
                <span className="h-2.5 w-2.5 rounded-full border border-[var(--retro-ink)] bg-[var(--retro-accent-dark)]" />
                Ready to send
              </div>
            </div>

            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              {/* Texto principal */}
              <div className="relative border-b-[3px] border-[var(--retro-ink)] p-6 sm:p-9 lg:border-b-0 lg:border-r-[3px] lg:p-12">
                <div className="flex items-center gap-3 font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-[var(--retro-accent-dark)]">
                  <span>05</span>

                  <span className="h-[2px] w-10 bg-[var(--retro-ink)] opacity-20" />

                  <span>Contato</span>
                </div>

                <h3 className="mt-7 max-w-3xl text-4xl font-extrabold uppercase leading-[0.92] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                  Tem um projeto,
                  <span className="block">desafio ou</span>
                  <span className="block text-[var(--retro-accent-dark)]">
                    oportunidade?
                  </span>
                </h3>

                <p className="mt-7 max-w-2xl font-mono text-[10px] leading-6 opacity-65 sm:text-[11px] sm:leading-7">
                  Estou aberta para conversar sobre desenvolvimento Full Stack,
                  aplicações web, aplicativos mobile, integrações, produtos
                  digitais e novas oportunidades profissionais.
                </p>

                <div className="mt-8 flex items-center gap-3 border-t-2 border-dashed border-[var(--retro-ink)]/25 pt-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--retro-ink)] bg-[var(--retro-accent)]">
                    <MapPin size={17} />
                  </div>

                  <div>
                    <p className="font-mono text-[7px] font-bold uppercase tracking-[0.12em] opacity-40">
                      Localização
                    </p>

                    <p className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.08em]">
                      Vitória — Espírito Santo
                    </p>
                  </div>
                </div>

                <div className="mt-10">
                  <p className="font-mono text-[8px] uppercase tracking-[0.12em] opacity-40">
                    Atenciosamente,
                  </p>

                  <p className="mt-3 text-2xl font-extrabold uppercase tracking-[-0.04em]">
                    Millena Lameri
                  </p>

                  <p className="mt-1 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-[var(--retro-accent-dark)]">
                    Full Stack & Mobile Developer
                  </p>
                </div>
              </div>

              <div className="relative bg-[#fbfaf5] p-6 sm:p-9 lg:p-10">
                <div className="absolute right-5 top-5 flex h-20 w-20 rotate-6 flex-col items-center justify-center border-2 border-dashed border-[var(--retro-ink)] bg-[var(--retro-accent)] text-center sm:right-8 sm:top-8">
                  <Send size={22} />

                  <span className="mt-1 font-mono text-[6px] font-extrabold uppercase tracking-[0.08em]">
                    Mia Mail
                  </span>
                </div>

                <div className="pr-20">
                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] opacity-40">
                    Destinatário
                  </p>

                  <h4 className="mt-3 text-2xl font-extrabold uppercase tracking-[-0.04em] sm:text-3xl">
                    Vamos conversar
                  </h4>
                </div>

                <div className="mt-10 space-y-3">
                  <a
                    href={`mailto:${email}`}
                    className="group grid grid-cols-[42px_minmax(0,1fr)_20px] items-center gap-3 rounded-xl border-2 border-[var(--retro-ink)] bg-white p-3 shadow-[4px_4px_0_rgba(34,40,44,0.2)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[var(--retro-accent)] hover:shadow-[2px_2px_0_rgba(34,40,44,0.2)] sm:p-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[var(--retro-ink)] bg-[var(--retro-accent)]">
                      <Mail size={17} />
                    </div>

                    <div className="min-w-0">
                      <span className="block font-mono text-[7px] font-bold uppercase tracking-[0.12em] opacity-40">
                        E-mail
                      </span>

                      <span className="mt-1 block truncate font-mono text-[9px] font-bold sm:text-[10px]">
                        {email}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>

                  <a
                    href="https://github.com/MillenaLameri"
                    target="_blank"
                    rel="noreferrer"
                    className="group grid grid-cols-[42px_minmax(0,1fr)_20px] items-center gap-3 rounded-xl border-2 border-[var(--retro-ink)] bg-white p-3 shadow-[4px_4px_0_rgba(34,40,44,0.2)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[var(--retro-accent)] hover:shadow-[2px_2px_0_rgba(34,40,44,0.2)] sm:p-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[var(--retro-ink)] bg-[var(--retro-accent)]">
                      <FaGithub size={18} />
                    </div>

                    <div className="min-w-0">
                      <span className="block font-mono text-[7px] font-bold uppercase tracking-[0.12em] opacity-40">
                        GitHub
                      </span>

                      <span className="mt-1 block truncate font-mono text-[9px] font-bold sm:text-[10px]">
                        github.com/MillenaLameri
                      </span>
                    </div>

                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/millena-lameri-48b737187"
                    target="_blank"
                    rel="noreferrer"
                    className="group grid grid-cols-[42px_minmax(0,1fr)_20px] items-center gap-3 rounded-xl border-2 border-[var(--retro-ink)] bg-white p-3 shadow-[4px_4px_0_rgba(34,40,44,0.2)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[var(--retro-accent)] hover:shadow-[2px_2px_0_rgba(34,40,44,0.2)] sm:p-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[var(--retro-ink)] bg-[var(--retro-accent)]">
                      <FaLinkedinIn size={17} />
                    </div>

                    <div className="min-w-0">
                      <span className="block font-mono text-[7px] font-bold uppercase tracking-[0.12em] opacity-40">
                        LinkedIn
                      </span>

                      <span className="mt-1 block truncate font-mono text-[9px] font-bold sm:text-[10px]">
                        Perfil profissional
                      </span>
                    </div>

                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>

                  <a
                    href="/curriculo.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="group grid grid-cols-[42px_minmax(0,1fr)_20px] items-center gap-3 rounded-xl border-2 border-[var(--retro-ink)] bg-white p-3 shadow-[4px_4px_0_rgba(34,40,44,0.2)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[var(--retro-accent)] hover:shadow-[2px_2px_0_rgba(34,40,44,0.2)] sm:p-4"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[var(--retro-ink)] bg-[var(--retro-accent)]">
                      <FileText size={17} />
                    </div>

                    <div className="min-w-0">
                      <span className="block font-mono text-[7px] font-bold uppercase tracking-[0.12em] opacity-40">
                        Currículo
                      </span>

                      <span className="mt-1 block truncate font-mono text-[9px] font-bold sm:text-[10px]">
                        Abrir arquivo PDF
                      </span>
                    </div>

                    <ArrowUpRight
                      size={15}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>

                <a
                  href={`mailto:${email}`}
                  className="group mt-6 flex min-h-14 w-full items-center justify-center gap-3 rounded-xl border-2 border-[var(--retro-ink)] bg-[var(--retro-accent-strong)] px-5 font-mono text-[9px] font-extrabold uppercase tracking-[0.12em] shadow-[5px_5px_0_var(--retro-shadow)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[var(--retro-accent)] hover:shadow-[2px_2px_0_var(--retro-shadow)]"
                >
                  <Send size={16} />
                  ENVIAR MENSAGEM
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>

            <div className="col-span-full flex flex-col gap-3 border-t-[3px] border-[var(--retro-ink)] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <span className="font-mono text-[7px] font-bold uppercase tracking-[0.12em] opacity-40">
                © 2026 Millena Lameri
              </span>

              <div className="flex items-center gap-2 font-mono text-[7px] font-bold uppercase tracking-[0.12em] opacity-40">
                <span className="h-2 w-2 rounded-full bg-[var(--retro-accent-dark)]" />
                Desenvolvido com React + TypeScript
              </div>
            </div>
          </motion.article>
        </div>

        <div className="flex flex-col gap-3 border-t-2 border-[var(--retro-ink)] bg-[var(--retro-paper-soft)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-mono text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--retro-ink)]">
            <span className="h-2.5 w-2.5 rounded-full border border-[var(--retro-ink)] bg-[var(--retro-accent-dark)]" />
            Contact module ready
          </div>

          <span className="font-mono text-[8px] font-bold uppercase tracking-[0.1em] text-[var(--retro-ink)] opacity-40">
            connect.exe • waiting for message
          </span>
        </div>
      </WindowReveal>
    </section>
  );
}
