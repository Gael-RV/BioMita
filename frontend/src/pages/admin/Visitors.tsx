import { useEffect, useState, type FormEvent } from "react";
import { Search, Plus, X } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Button } from "../../components/ui/button";
import type { Visite, AireProtegee, Agent } from "../../types/objectTypes";

const API_BASE = "http://localhost:8080";

const NATIONALITES = [
  "Malgache",
  "Française",
  "Américaine",
  "Britannique",
  "Allemande",
  "Italienne",
  "Espagnole",
  "Belge",
  "Suisse",
  "Canadienne",
  "Chinoise",
  "Japonaise",
  "Sud-Africaine",
  "Autre",
];

type NouvelleVisiteForm = {
  representant_nom: string;
  cin_passeport: string;
  nationalite: string;
  nombre_visiteurs: string;
  aire_id: string;
  agent_id: string;
  montant_total: string;
  date_visite: string;
};

const emptyForm: NouvelleVisiteForm = {
  representant_nom: "",
  cin_passeport: "",
  nationalite: "",
  nombre_visiteurs: "1",
  aire_id: "",
  agent_id: "",
  montant_total: "",
  date_visite: new Date().toISOString().slice(0, 10),
};

// tableau qui va afficher la liste des visiteurs 
export default function Visitors() {
  const [query, setQuery] = useState<string>("");
  const [areaFilter, setAreaFilter] = useState<string>("Toutes");
  const [visites, setVisites] = useState<Visite[]>([]);
  const [aires, setAires] = useState<AireProtegee[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<NouvelleVisiteForm>(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const filtered = visites.filter((v) => {
    const matchesArea = areaFilter === "Toutes" || v.aire_nom === areaFilter;
    const matchesQuery = (v.representant_nom ?? "").toLowerCase().includes(query.toLowerCase());
    return matchesArea && matchesQuery;
  });

  function money(nombre_visiteurs: number): string {
    return nombre_visiteurs.toLocaleString("fr-FR") + " Ar";
  }

  async function getUsers() {
    try {
      const res = await fetch(`${API_BASE}/visites`);
      const data = await res.json();
      setVisites(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
    }
  }

  async function getAire() {
    try {
      const res = await fetch(`${API_BASE}/aires-protegees`);
      const data = await res.json();
      setAires(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
    }
  }

  async function getAgents() {
    try {
      const res = await fetch(`${API_BASE}/utilisateurs/agents-terrain-full`);
      const data = await res.json();
      setAgents(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getUsers();
    getAire();
    getAgents();
  }, []);

  // Aire actuellement sélectionnée dans le formulaire
  const selectedAire = aires.find((a) => String(a.id) === form.aire_id);
  const tarifTicket = Number(selectedAire?.tarif_ticket ?? 0);
  const tarifGuide = Number(selectedAire?.tarif_guide ?? 0);

  // Recalcule le montant automatiquement dès que l'aire ou le nombre de visiteurs change
  useEffect(() => {
    if (!selectedAire) return;
    const nb = Number(form.nombre_visiteurs) || 0;
    const total = tarifTicket * nb + tarifGuide;
    setForm((prev) => ({ ...prev, montant_total: String(total) }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.aire_id, form.nombre_visiteurs, aires]);

  function updateForm<K extends keyof NouvelleVisiteForm>(key: K, value: NouvelleVisiteForm[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function openModal() {
    setForm({
      ...emptyForm,
      aire_id: aires[0]?.id ?? "",
      agent_id: agents[0]?.id ? String(agents[0].id) : "",
      date_visite: new Date().toISOString().slice(0, 10),
    });
    setFormError(null);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setFormError(null);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);

    if (
      !form.representant_nom ||
      !form.cin_passeport ||
      !form.nationalite ||
      !form.aire_id ||
      !form.agent_id ||
      !form.montant_total ||
      !form.date_visite
    ) {
      setFormError("Merci de remplir tous les champs.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/visites`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          representant_nom: form.representant_nom,
          cin_passeport: form.cin_passeport,
          nationalite: form.nationalite,
          nombre_visiteurs: Number(form.nombre_visiteurs),
          aire_id: Number(form.aire_id),
          agent_id: Number(form.agent_id),
          montant_total: Number(form.montant_total),
          date_visite: form.date_visite,
        }),
      });

      const data = await res.json();

      if (!res.ok || data?.status === "error") {
        const messages = data?.errors ? Object.values(data.errors).join(" ") : data?.message;
        setFormError(messages || "Impossible d'enregistrer la visite.");
        return;
      }

      await getUsers();
      closeModal();
    } catch (error) {
      console.error(error);
      setFormError("Erreur réseau : impossible de contacter le serveur.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="px-5 md:px-8">
      <div className="pt-6 md:pt-8 pb-5">
        <h1 className="text-xl font-semibold text-stone-900 tracking-tight">Visiteurs</h1>
        <p className="text-sm text-stone-500 mt-0.5">Toutes les visites, tous agents confondus</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="relative">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <Input
            placeholder="Rechercher un représentant…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9 w-64"
          />
        </div>
        <select
          value={areaFilter}
          onChange={(e) => setAreaFilter(e.target.value)}
          className="rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
        >
          <option>Toutes</option>
          {aires.map((a) => (
            <option key={a.id}>{a.nom}</option>
          ))}
        </select>
        <Button onClick={openModal} className="ml-auto shrink-0">
          <Plus size={16} /> Nouvelle visite
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-stone-500 border-b border-stone-100">
                <th className="px-5 py-3 font-medium">Heure</th>
                <th className="px-5 py-3 font-medium">Représentant</th>
                <th className="px-5 py-3 font-medium">Nationalité</th>
                <th className="px-5 py-3 font-medium">Aire</th>
                <th className="px-5 py-3 font-medium">Visiteurs</th>
                <th className="px-5 py-3 font-medium text-right">Montant</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.id} className="border-b border-stone-50 hover:bg-stone-50">
                  <td className="px-5 py-3 text-stone-500">{v.time}</td>
                  <td className="px-5 py-3 text-stone-900 font-medium">{v.representant_nom}</td>
                  <td className="px-5 py-3 text-stone-600">{v.nationalite}</td>
                  <td className="px-5 py-3 text-stone-600">{v.aire_nom}</td>
                  <td className="px-5 py-3 text-stone-600">{v.nombre_visiteurs}</td>
                  <td className="px-5 py-3 text-stone-900 text-right font-medium">{money(v.montant_total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b border-stone-100 flex items-center justify-between">
              <h2 className="font-semibold text-stone-900 text-[15px] tracking-tight">Nouvelle visite</h2>
              <button
                onClick={closeModal}
                className="text-stone-400 hover:text-stone-600"
                aria-label="Fermer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="representant_nom">Nom du représentant</Label>
                <Input
                  id="representant_nom"
                  value={form.representant_nom}
                  onChange={(e) => updateForm("representant_nom", e.target.value)}
                  placeholder="Ex: Jean Rakoto"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="cin_passeport">CIN / Passeport</Label>
                  <Input
                    id="cin_passeport"
                    value={form.cin_passeport}
                    onChange={(e) => updateForm("cin_passeport", e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="nationalite">Nationalité</Label>
                  <select
                    id="nationalite"
                    value={form.nationalite}
                    onChange={(e) => updateForm("nationalite", e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="">Sélectionner…</option>
                    {NATIONALITES.map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="aire_id">Aire protégée</Label>
                  <select
                    id="aire_id"
                    value={form.aire_id}
                    onChange={(e) => updateForm("aire_id", e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="">Sélectionner…</option>
                    {aires.map((a) => (
                      <option key={a.id} value={a.id}>{a.nom}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="agent_id">Agent</Label>
                  <select
                    id="agent_id"
                    value={form.agent_id}
                    onChange={(e) => updateForm("agent_id", e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                  >
                    <option value="">Sélectionner…</option>
                    {agents.map((ag) => (
                      <option key={ag.id} value={ag.id}>{ag.nom}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="nombre_visiteurs">Nombre de visiteurs</Label>
                  <Input
                    id="nombre_visiteurs"
                    type="number"
                    min={1}
                    value={form.nombre_visiteurs}
                    onChange={(e) => updateForm("nombre_visiteurs", e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="montant_total">Montant total (Ar)</Label>
                  <Input
                    id="montant_total"
                    type="number"
                    value={form.montant_total}
                    readOnly
                    disabled
                    className="bg-stone-50 text-stone-700 font-medium"
                  />
                  {selectedAire && (
                    <p className="text-xs text-stone-400">
                      {Number(form.nombre_visiteurs) || 0} × {money(tarifTicket)} (ticket) + {money(tarifGuide)} (guide)
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="date_visite">Date de la visite</Label>
                <Input
                  id="date_visite"
                  type="date"
                  value={form.date_visite}
                  readOnly
                  disabled
                  className="bg-stone-50 text-stone-700 font-medium"
                />
              </div>

              {formError && (
                <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={closeModal}>
                  Annuler
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Enregistrement…" : "Enregistrer"}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}