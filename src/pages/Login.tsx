import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/Button";
import { toast } from "sonner";
import { Truck, Mail, Lock, Loader2, Eye, EyeOff, Building2 } from "lucide-react";
import logoAsset from "@/assets/piaui-log-logo.png.asset.json";

const logoUrl = logoAsset.url;

export default function Login() {
  const nav = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [name, setName] = useState("");
  const [setor, setSetor] = useState("");
  const [setores, setSetores] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (mode !== "signup") return;
    (async () => {
      const { data, error } = await supabase
        .from("setores" as any)
        .select("nome")
        .order("ordem")
        .order("nome");
      if (error) { console.error(error); return; }
      setSetores(((data ?? []) as any[]).map((r) => r.nome));
    })();
  }, [mode]);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true);
    try {
      if (mode === "signup") {
        if (!name.trim()) throw new Error("Informe seu nome");
        if (!setor) throw new Error("Selecione um setor");
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: { full_name: name, departamento: setor },
          },
        });
        if (error) throw error;
        toast.success("Conta criada! Você já pode entrar.");
        setMode("signin");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        nav("/");
      }
    } catch (e: any) { toast.error(e.message ?? "Erro"); }
    finally { setLoading(false); }
  }

  async function google() {
    setLoading(true);
    try {
      const result = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
      });
      if (result.error) throw result.error;
      if (result.redirected) return;
      const { data, error } = await supabase.auth.getUser();
      if (error) throw error;
      if (data.user) nav("/");
    } catch {
      toast.error("Não foi possível continuar com Google. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  async function forgotPassword() {
    if (!email) { toast.error("Digite seu email primeiro"); return; }
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setLoading(false);
    if (error) toast.error(error.message);
    else toast.success("Email de redefinição enviado! Verifique sua caixa de entrada.");
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex relative grid-bg bg-card/30 p-12 flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative flex items-center gap-3">
          <div className="size-10 rounded-xl bg-primary/20 grid place-items-center"><Truck className="size-5 text-primary" /></div>
          <div className="font-bold text-lg">Portal de Conhecimento</div>
        </div>
        <div className="relative">
          <h1 className="text-4xl font-bold leading-tight mb-4">Treinamentos<br/><span className="text-primary">automatizados por IA</span></h1>
          <p className="text-muted-foreground max-w-md">Vídeos, PDFs e QR Codes gerados automaticamente. Treinamento padronizado para toda a operação da transportadora.</p>
        </div>
        <div className="relative text-xs text-muted-foreground">© Portal de Conhecimento - Advance</div>
      </div>

      <div className="grid place-items-center p-6">
        <form onSubmit={submit} className="w-full max-w-sm space-y-5 glass rounded-xl p-7">
          <div>
            <h2 className="text-2xl font-bold">{mode === "signin" ? "Entrar" : "Criar conta"}</h2>
            <p className="text-sm text-muted-foreground mt-1">Acesse o Portal de Conhecimento da Imediata Transportes</p>
          </div>

          <div className="flex justify-center">
            <img src={logoUrl} alt="Piauí Log" className="h-14 w-auto" />
          </div>

          <Button type="button" variant="outline" onClick={google} disabled={loading}
            className="w-full gap-[10px] px-3 py-2.5 border-[#8E918F] bg-[#131314] text-[#E3E3E3] hover:bg-[#1F1F1F] text-sm leading-5 font-medium">
            <svg aria-hidden="true" className="size-[18px] shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
            Continuar com Google
          </Button>

          <div className="relative text-center text-xs text-muted-foreground">
            <span className="bg-card px-2 relative z-10">ou com email</span>
            <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
          </div>

          {mode === "signup" && (
            <Field icon={<Mail className="size-4" />} placeholder="Nome completo" value={name} onChange={(v) => setName(v)} />
          )}
          <Field icon={<Mail className="size-4" />} type="email" placeholder="email@empresa.com" value={email} onChange={setEmail} />
          <PasswordField value={password} onChange={setPassword} />
          {mode === "signup" && (
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"><Building2 className="size-4" /></span>
              <select
                required
                value={setor}
                onChange={(e) => setSetor(e.target.value)}
                className="w-full bg-background/60 border border-border rounded-md py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 appearance-none"
              >
                <option value="" disabled>Selecione seu setor</option>
                {setores.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          )}

          <button disabled={loading} className="w-full bg-primary text-primary-foreground py-2.5 rounded-md font-medium hover:bg-primary/90 transition flex items-center justify-center gap-2">
            {loading && <Loader2 className="size-4 animate-spin" />}
            {mode === "signin" ? "Entrar" : "Criar conta"}
          </button>

          <button type="button" onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="w-full text-sm text-muted-foreground hover:text-foreground">
            {mode === "signin" ? "Não tem conta? Criar agora" : "Já tem conta? Entrar"}
          </button>

          {mode === "signin" && (
            <button type="button" onClick={forgotPassword} disabled={loading}
              className="w-full text-xs text-muted-foreground hover:text-primary">
              Esqueci minha senha
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

function Field({ icon, type = "text", placeholder, value, onChange }:
  { icon: React.ReactNode; type?: string; placeholder: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>
      <input type={type} required placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full bg-background/60 border border-border rounded-md py-2.5 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
    </div>
  );
}

function PasswordField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"><Lock className="size-4" /></span>
      <input type={show ? "text" : "password"} required placeholder="Senha" value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full bg-background/60 border border-border rounded-md py-2.5 pl-9 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Ocultar senha" : "Mostrar senha"}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
        {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
      </button>
    </div>
  );
}
