import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Clock3,
  Filter,
  Gauge,
  LayoutDashboard,
  Settings,
  TrendingDown,
  TrendingUp,
  Truck,
  Wrench,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
} from "recharts";

const hourlyAssembly = [
  { hour: "06:00", target: 12, actual: 11 },
  { hour: "07:00", target: 12, actual: 12 },
  { hour: "08:00", target: 12, actual: 10 },
  { hour: "09:00", target: 12, actual: 12 },
  { hour: "10:00", target: 12, actual: 11 },
  { hour: "11:00", target: 12, actual: 12 },
  { hour: "12:00", target: 8, actual: 7 },
  { hour: "13:00", target: 12, actual: 11 },
  { hour: "14:00", target: 12, actual: 13 },
  { hour: "15:00", target: 12, actual: 12 },
];

const stationBalance = [
  { station: "Posto 10", cycle: 69, takt: 72 },
  { station: "Posto 20", cycle: 74, takt: 72 },
  { station: "Posto 30", cycle: 71, takt: 72 },
  { station: "Teste final", cycle: 77, takt: 72 },
];


const downtimePareto = [
  { cause: "Abastecimento de componentes", minutes: 62 },
  { cause: "Falha de parafusadeira", minutes: 47 },
  { cause: "Ajuste de dispositivo", minutes: 35 },
  { cause: "Aguardando qualidade", minutes: 24 },
  { cause: "Rastreabilidade / leitura", minutes: 18 },
];

const qualityTrend = [
  { day: "Seg", fpy: 97.8, leak: 1.7, torqueOk: 98.9 },
  { day: "Ter", fpy: 98.1, leak: 1.4, torqueOk: 99.1 },
  { day: "Qua", fpy: 97.5, leak: 1.9, torqueOk: 98.5 },
  { day: "Qui", fpy: 98.4, leak: 1.2, torqueOk: 99.3 },
  { day: "Sex", fpy: 98.7, leak: 1.0, torqueOk: 99.5 },
  { day: "Sáb", fpy: 98.9, leak: 0.8, torqueOk: 99.6 },
];

const alarmFeed = [
  { time: "14:06", line: "Montagem NG-01", severity: "Alta", event: "Torque fora de faixa no Posto 20" },
  { time: "13:51", line: "Montagem NG-01", severity: "Média", event: "Tempo de ciclo acima do takt no teste final" },
  { time: "13:34", line: "Montagem AFM-02", severity: "Baixa", event: "Reposição pendente do kit de vedação" },
  { time: "13:17", line: "Montagem NG-01", severity: "Alta", event: "Falha intermitente na leitura de código DataMatrix" },
  { time: "12:58", line: "Montagem AFM-02", severity: "Média", event: "Leak test acima do limite de referência" },
];

const logisticsTrend = [
  { hour: "06:00", abastecimento: 96, kits: 98 },
  { hour: "08:00", abastecimento: 94, kits: 97 },
  { hour: "10:00", abastecimento: 91, kits: 95 },
  { hour: "12:00", abastecimento: 93, kits: 96 },
  { hour: "14:00", abastecimento: 97, kits: 99 },
  { hour: "15:00", abastecimento: 98, kits: 99 },
];

const causesPie = [
  { name: "Paradas de equipamento", value: 42, color: "#ef4444" },
  { name: "Abastecimento", value: 31, color: "#f59e0b" },
  { name: "Qualidade / retrabalho", value: 27, color: "#10b981" },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function KpiCard({ title, value, subtitle, icon: Icon, delta, trend = "up", accent = "blue" }) {
  const accents = {
    blue: "from-sky-500/20 to-cyan-500/10 border-sky-500/20",
    green: "from-emerald-500/20 to-lime-500/10 border-emerald-500/20",
    amber: "from-amber-500/20 to-yellow-500/10 border-amber-500/20",
    red: "from-rose-500/20 to-orange-500/10 border-rose-500/20",
    violet: "from-violet-500/20 to-fuchsia-500/10 border-violet-500/20",
  };

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
      <Card className={cn("border bg-gradient-to-br", accents[accent])}>
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm text-slate-500">{title}</div>
              <div className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">{value}</div>
              <div className="mt-1 text-xs text-slate-500">{subtitle}</div>
            </div>
            <div className="rounded-2xl bg-white/70 p-3 shadow-sm">
              <Icon className="h-5 w-5 text-slate-700" />
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm">
            {trend === "up" ? (
              <TrendingUp className="h-4 w-4 text-emerald-600" />
            ) : (
              <TrendingDown className="h-4 w-4 text-rose-600" />
            )}
            <span className={trend === "up" ? "text-emerald-700" : "text-rose-700"}>{delta}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SectionTitle({ icon: Icon, title, description, action }) {
  return (
    <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-slate-100 p-2 text-slate-700">
            <Icon className="h-4 w-4" />
          </div>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">{title}</h2>
        </div>
        <p className="mt-1 text-sm text-slate-500">{description}</p>
      </div>
      {action}
    </div>
  );
}

function AlarmSeverityBadge({ severity }) {
  const map = {
    Alta: "bg-rose-100 text-rose-700 border-rose-200",
    Média: "bg-amber-100 text-amber-700 border-amber-200",
    Baixa: "bg-emerald-100 text-emerald-700 border-emerald-200",
  };
  return <Badge className={cn("border", map[severity])}>{severity}</Badge>;
}

export default function AssemblyLineDashboardWebsite() {
  const [line, setLine] = useState("ng01");
  const [shift, setShift] = useState("a");
  const [period, setPeriod] = useState("hoje");
  const [search, setSearch] = useState("");

  const filteredAlarms = useMemo(() => {
    return alarmFeed.filter((item) => item.event.toLowerCase().includes(search.toLowerCase()) || item.line.toLowerCase().includes(search.toLowerCase()));
  }, [search]);

  const metrics = useMemo(() => {
    const base = line === "ng01"
      ? {
          oee: 84.1,
          availability: 89.6,
          performance: 94.2,
          quality: 99.1,
          fpy: 98.6,
          takt: 72,
          cycle: 74,
          output: 113,
          rework: 1.4,
          leakRate: 1.0,
          torqueApproval: 99.3,
        }
      : {
          oee: 80.8,
          availability: 86.8,
          performance: 92.4,
          quality: 98.8,
          fpy: 97.9,
          takt: 78,
          cycle: 80,
          output: 106,
          rework: 1.9,
          leakRate: 1.5,
          torqueApproval: 98.8,
        };
    const shiftFactor = shift === "a" ? 0 : shift === "b" ? -1.1 : 0.6;
    const periodFactor = period === "hoje" ? 0 : period === "7dias" ? 0.8 : -0.5;
    return {
      oee: +(base.oee + shiftFactor + periodFactor).toFixed(1),
      availability: +(base.availability + shiftFactor * 0.5 + periodFactor * 0.8).toFixed(1),
      performance: +(base.performance + shiftFactor * 0.4 + periodFactor * 0.4).toFixed(1),
      quality: +(base.quality + periodFactor * 0.15).toFixed(1),
      fpy: +(base.fpy + periodFactor * 0.2).toFixed(1),
      takt: base.takt,
      cycle: base.cycle,
      output: Math.round(base.output + periodFactor * 4),
      rework: +(base.rework - periodFactor * 0.08).toFixed(2),
      leakRate: +(base.leakRate - periodFactor * 0.06).toFixed(2),
      torqueApproval: +(base.torqueApproval + periodFactor * 0.1).toFixed(1),
    };
  }, [line, shift, period]);

  const progressToGoal = Math.min(100, Math.round((metrics.output / 120) * 100));
  const statusLabel = metrics.oee >= 83 ? "Estável" : metrics.oee >= 79 ? "Atenção" : "Crítico";
  const statusColor = metrics.oee >= 83 ? "bg-emerald-100 text-emerald-700" : metrics.oee >= 79 ? "bg-amber-100 text-amber-700" : "bg-rose-100 text-rose-700";
  const sidebarItems = [
    { label: "Visão Geral", icon: LayoutDashboard },
    { label: "Montagem", icon: BarChart3 },
    { label: "Qualidade", icon: CheckCircle2 },
    { label: "Logística", icon: Truck },
    { label: "Manutenção", icon: Wrench },
    { label: "Configurações", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-slate-200 bg-white/90 backdrop-blur">
          <div className="flex h-full flex-col p-5">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="rounded-2xl bg-slate-900 p-3 text-white shadow-lg">
                <Gauge className="h-5 w-5" />
              </div>
              <div>
                <div className="text-lg font-semibold tracking-tight">Assembly Flow Control</div>
                <div className="text-xs text-slate-500">Dashboard da linha de montagem e testes</div>
              </div>
            </div>

            <nav className="mt-5 space-y-2">
              {sidebarItems.map((item, index) => (
                <button
                  key={item.label}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition",
                    index === 0 ? "bg-slate-900 text-white shadow-md" : "text-slate-600 hover:bg-slate-100"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="mt-6 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-700 p-5 text-white shadow-xl">
              <div className="text-sm text-slate-200">Meta diária da linha</div>
              <div className="mt-2 text-3xl font-semibold">120 un.</div>
              <div className="mt-3 text-xs text-slate-300">Montagem concluída + teste final aprovado</div>
              <div className="mt-4">
                <Progress value={progressToGoal} className="h-3 bg-slate-700" />
                <div className="mt-2 flex items-center justify-between text-xs text-slate-300">
                  <span>{metrics.output} un.</span>
                  <span>{progressToGoal}%</span>
                </div>
              </div>
            </div>

            <div className="mt-auto rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm font-medium">Status operacional</div>
              <div className="mt-2 flex items-center gap-2">
                <Badge className={cn("border-0", statusColor)}>{statusLabel}</Badge>
                <span className="text-xs text-slate-500">Baseado no OEE da linha</span>
              </div>
            </div>
          </div>
        </aside>

        <main className="p-4 md:p-6 xl:p-8">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight">Dashboard da Linha de Montagem</h1>
                <p className="mt-1 text-sm text-slate-500">Visão em tempo real dos postos de montagem, qualidade, logística interna e manutenção da linha.</p>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                <div className="min-w-[170px]">
                  <Select value={line} onValueChange={setLine}>
                    <SelectTrigger className="rounded-2xl bg-white">
                      <SelectValue placeholder="Linha" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ng01">Montagem NG-01</SelectItem>
                      <SelectItem value="afm02">Montagem AFM-02</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="min-w-[140px]">
                  <Select value={shift} onValueChange={setShift}>
                    <SelectTrigger className="rounded-2xl bg-white">
                      <SelectValue placeholder="Turno" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="a">Turno A</SelectItem>
                      <SelectItem value="b">Turno B</SelectItem>
                      <SelectItem value="c">Turno C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="min-w-[140px]">
                  <Select value={period} onValueChange={setPeriod}>
                    <SelectTrigger className="rounded-2xl bg-white">
                      <SelectValue placeholder="Período" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hoje">Hoje</SelectItem>
                      <SelectItem value="7dias">Últimos 7 dias</SelectItem>
                      <SelectItem value="30dias">Últimos 30 dias</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="relative">
                  <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar posto, evento..."
                    className="rounded-2xl bg-white pl-10"
                  />
                  <Filter className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
              <KpiCard title="OEE" value={`${metrics.oee}%`} subtitle="Eficiência global da linha" icon={Gauge} delta="+1,2 pp vs. ontem" trend="up" accent="blue" />
              <KpiCard title="FPY" value={`${metrics.fpy}%`} subtitle="First Pass Yield da montagem" icon={CheckCircle2} delta="+0,4 pp" trend="up" accent="green" />
              <KpiCard title="Tempo de ciclo" value={`${metrics.cycle}s`} subtitle="Ciclo médio da linha" icon={Clock3} delta="+2 s vs. takt" trend="down" accent="amber" />
              <KpiCard title="Retrabalho" value={`${metrics.rework}%`} subtitle="Peças com intervenção adicional" icon={Activity} delta="-0,2 pp" trend="up" accent="violet" />
              <KpiCard title="Leak rate" value={`${metrics.leakRate}%`} subtitle="Reprovação no teste de estanqueidade" icon={AlertTriangle} delta="-0,1 pp" trend="up" accent="red" />
            </div>

            <Tabs defaultValue="montagem" className="mt-8">
              <TabsList className="grid w-full grid-cols-1 rounded-2xl bg-slate-100 p-1 md:grid-cols-4">
                <TabsTrigger value="montagem" className="rounded-xl">Montagem</TabsTrigger>
                <TabsTrigger value="qualidade" className="rounded-xl">Qualidade</TabsTrigger>
                <TabsTrigger value="logistica" className="rounded-xl">Logística</TabsTrigger>
                <TabsTrigger value="manutencao" className="rounded-xl">Manutenção</TabsTrigger>
              </TabsList>

              <TabsContent value="montagem" className="mt-6 space-y-6">
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.6fr_1fr]">
                  <Card className="rounded-3xl border-slate-200 shadow-sm">
                    <CardHeader>
                      <CardTitle>Montagem hora a hora</CardTitle>
                      <CardDescription>Comparação entre meta e produzido com aprovação no teste final</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[340px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={hourlyAssembly}>
                          <defs>
                            <linearGradient id="actualFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0f172a" stopOpacity={0.25} />
                              <stop offset="95%" stopColor="#0f172a" stopOpacity={0.02} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="hour" stroke="#64748b" fontSize={12} />
                          <YAxis stroke="#64748b" fontSize={12} />
                          <Tooltip />
                          <Legend />
                          <Area type="monotone" dataKey="target" stroke="#94a3b8" fill="#cbd5e1" fillOpacity={0.3} name="Meta" />
                          <Area type="monotone" dataKey="actual" stroke="#0f172a" fill="url(#actualFill)" name="Produzido OK" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <div className="grid gap-6">
                    <Card className="rounded-3xl border-slate-200 shadow-sm">
                      <CardHeader>
                        <CardTitle>Ritmo da linha</CardTitle>
                        <CardDescription>Comparação entre takt time e ciclo médio</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <div className="mb-2 flex items-center justify-between text-sm">
                              <span className="text-slate-500">Takt time</span>
                              <span className="font-medium">{metrics.takt}s</span>
                            </div>
                            <Progress value={Math.min(100, (metrics.takt / 100) * 100)} className="h-3" />
                          </div>
                          <div>
                            <div className="mb-2 flex items-center justify-between text-sm">
                              <span className="text-slate-500">Tempo de ciclo</span>
                              <span className="font-medium">{metrics.cycle}s</span>
                            </div>
                            <Progress value={Math.min(100, (metrics.cycle / 100) * 100)} className="h-3" />
                          </div>
                          <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                            {metrics.cycle <= metrics.takt ? (
                              <span className="text-emerald-700">Linha aderente ao takt. Capacidade suficiente para a demanda do turno.</span>
                            ) : (
                              <span className="text-rose-700">Ciclo acima do takt. Priorizar gargalo de posto e ações de balanceamento.</span>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="rounded-3xl border-slate-200 shadow-sm">
                      <CardHeader>
                        <CardTitle>Principais perdas da linha</CardTitle>
                        <CardDescription>Composição das perdas de eficiência</CardDescription>
                      </CardHeader>
                      <CardContent className="h-[220px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie data={causesPie} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={78} innerRadius={42}>
                              {causesPie.map((entry) => (
                                <Cell key={entry.name} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                          </PieChart>
                        </ResponsiveContainer>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr]">
                  <Card className="rounded-3xl border-slate-200 shadow-sm">
                    <CardHeader>
                      <CardTitle>Pareto de paradas da montagem</CardTitle>
                      <CardDescription>Tempo total de parada por causa principal</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[320px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={downtimePareto} layout="vertical" margin={{ left: 20, right: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis type="number" stroke="#64748b" fontSize={12} />
                          <YAxis dataKey="cause" type="category" width={170} stroke="#64748b" fontSize={12} />
                          <Tooltip />
                          <Bar dataKey="minutes" radius={[0, 12, 12, 0]} fill="#0f172a" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>


                  <Card className="rounded-3xl border-slate-200 shadow-sm">
                    <CardHeader>
                      <CardTitle>Balanceamento por posto</CardTitle>
                      <CardDescription>Tempo de ciclo por estação vs. takt</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[320px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stationBalance}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="station" stroke="#64748b" fontSize={12} />
                          <YAxis stroke="#64748b" fontSize={12} />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="cycle" fill="#0f172a" radius={[8, 8, 0, 0]} name="Ciclo" />
                          <Bar dataKey="takt" fill="#38bdf8" radius={[8, 8, 0, 0]} name="Takt" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="qualidade" className="mt-6 space-y-6">
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                  <Card className="rounded-3xl border-slate-200 shadow-sm">
                    <CardHeader>
                      <CardTitle>Tendência de qualidade</CardTitle>
                      <CardDescription>FPY, leak test e aprovação de torque ao longo da semana</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[340px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={qualityTrend}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
                          <YAxis yAxisId="left" stroke="#64748b" fontSize={12} domain={[95, 100]} />
                          <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={12} domain={[0, 3]} />
                          <Tooltip />
                          <Legend />
                          <Line yAxisId="left" type="monotone" dataKey="fpy" stroke="#10b981" strokeWidth={2.5} name="FPY (%)" />
                          <Line yAxisId="left" type="monotone" dataKey="torqueOk" stroke="#0f172a" strokeWidth={2.5} name="Torque OK (%)" />
                          <Line yAxisId="right" type="monotone" dataKey="leak" stroke="#ef4444" strokeWidth={2.5} name="Leak rate (%)" />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border-slate-200 shadow-sm">
                    <CardHeader>
                      <CardTitle>Resumo de qualidade da montagem</CardTitle>
                      <CardDescription>Indicadores críticos para resposta rápida</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <div className="text-sm text-slate-500">FPY atual</div>
                        <div className="mt-1 text-2xl font-semibold">{metrics.fpy}%</div>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <div className="text-sm text-slate-500">Aprovação de torque</div>
                        <div className="mt-1 text-2xl font-semibold">{metrics.torqueApproval}%</div>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <div className="text-sm text-slate-500">Retrabalho</div>
                        <div className="mt-1 text-2xl font-semibold">{metrics.rework}%</div>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                        <p className="font-medium text-slate-800">Ações sugeridas</p>
                        <ul className="mt-2 list-disc space-y-1 pl-5">
                          <li>Priorizar análise de torque no posto com maior dispersão.</li>
                          <li>Revisar plano de contenção para estanqueidade e componentes de vedação.</li>
                          <li>Atuar em poka-yoke e rastreabilidade do subconjunto crítico.</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="rounded-3xl border-slate-200 shadow-sm">
                  <CardHeader>
                    <CardTitle>Feed de alertas e ocorrências</CardTitle>
                    <CardDescription>Eventos críticos da linha de montagem para priorização imediata</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {filteredAlarms.map((alarm, index) => (
                        <motion.div
                          key={`${alarm.time}-${index}`}
                          initial={{ opacity: 0, x: 6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.2, delay: index * 0.03 }}
                          className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 md:flex-row md:items-center md:justify-between"
                        >
                          <div className="flex items-center gap-4">
                            <div className="rounded-2xl bg-slate-100 p-3 text-slate-700">
                              <AlertTriangle className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-slate-900">{alarm.event}</div>
                              <div className="mt-1 text-xs text-slate-500">{alarm.line} • {alarm.time}</div>
                            </div>
                          </div>
                          <AlarmSeverityBadge severity={alarm.severity} />
                        </motion.div>
                      ))}
                      {filteredAlarms.length === 0 && (
                        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                          Nenhum evento encontrado para o filtro informado.
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="logistica" className="mt-6 space-y-6">
                <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                  <Card className="rounded-3xl border-slate-200 shadow-sm">
                    <CardHeader>
                      <CardTitle>Abastecimento da linha</CardTitle>
                      <CardDescription>Nível de atendimento logístico e disponibilidade de kits</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[340px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={logisticsTrend}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="hour" stroke="#64748b" fontSize={12} />
                          <YAxis stroke="#64748b" fontSize={12} domain={[85, 100]} />
                          <Tooltip />
                          <Legend />
                          <Line type="monotone" dataKey="abastecimento" stroke="#0f172a" strokeWidth={2.5} name="Atendimento de abastecimento (%)" />
                          <Line type="monotone" dataKey="kits" stroke="#38bdf8" strokeWidth={2.5} name="Disponibilidade de kits (%)" />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>


                  <Card className="rounded-3xl border-slate-200 shadow-sm">
                    <CardHeader>
                      <CardTitle>Resumo logístico</CardTitle>
                      <CardDescription>Pontos sensíveis que impactam o fluxo da montagem</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <div className="text-sm text-slate-500">Abastecimento no horário</div>
                        <div className="mt-1 text-2xl font-semibold">96.8%</div>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <div className="text-sm text-slate-500">Kits completos</div>
                        <div className="mt-1 text-2xl font-semibold">98.4%</div>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                        <p className="font-medium text-slate-800">Focos de atuação</p>
                        <ul className="mt-2 list-disc space-y-1 pl-5">
                          <li>Sincronizar supermercado com consumo real por posto.</li>
                          <li>Reduzir quebra de sequência de kits críticos.</li>
                          <li>Antecipar reposição dos itens com maior giro no turno.</li>
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>


              <TabsContent value="manutencao" className="mt-6 space-y-6">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  <Card className="rounded-3xl border-slate-200 shadow-sm lg:col-span-2">
                    <CardHeader>
                      <CardTitle>Plano de ações de manutenção</CardTitle>
                      <CardDescription>Atividades priorizadas dos equipamentos da linha de montagem</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-hidden rounded-2xl border border-slate-200">
                        <div className="grid grid-cols-4 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600">
                          <div>Equipamento</div>
                          <div>Status</div>
                          <div>Prioridade</div>
                          <div>Próxima ação</div>
                        </div>
                        {[
                          ["Parafusadeira Posto 20", "Pendente", "Alta", "Calibração e validação de torque"],
                          ["Leitor DataMatrix", "Em análise", "Alta", "Troca do sensor ótico"],
                          ["Dispositivo de prensagem", "Planejado", "Média", "Lubrificação e inspeção"],
                          ["Bancada de leak test", "Concluído", "Baixa", "Monitoramento do desvio"],
                        ].map((row, i) => (
                          <div key={i} className="grid grid-cols-4 border-t border-slate-200 px-4 py-3 text-sm">
                            <div>{row[0]}</div>
                            <div className="text-slate-600">{row[1]}</div>
                            <div>
                              <Badge className={cn("border", row[2] === "Alta" ? "bg-rose-100 text-rose-700 border-rose-200" : row[2] === "Média" ? "bg-amber-100 text-amber-700 border-amber-200" : "bg-emerald-100 text-emerald-700 border-emerald-200")}>{row[2]}</Badge>
                            </div>
                            <div className="text-slate-600">{row[3]}</div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="rounded-3xl border-slate-200 shadow-sm">
                    <CardHeader>
                      <CardTitle>Confiabilidade da linha</CardTitle>
                      <CardDescription>Indicadores de manutenção para o turno</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <div className="text-sm text-slate-500">MTBF</div>
                        <div className="mt-1 text-2xl font-semibold">138 h</div>
                        <div className="mt-1 text-xs text-emerald-700">+7% vs. mês anterior</div>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <div className="text-sm text-slate-500">MTTR</div>
                        <div className="mt-1 text-2xl font-semibold">19 min</div>
                        <div className="mt-1 text-xs text-emerald-700">-10% vs. mês anterior</div>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <div className="text-sm text-slate-500">Disponibilidade técnica</div>
                        <div className="mt-1 text-2xl font-semibold">{metrics.availability}%</div>
                      </div>
                      <Button className="w-full rounded-2xl bg-slate-900 hover:bg-slate-800">Abrir plano de ação</Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
                <CardContent className="p-5">
                  <SectionTitle
                    icon={BarChart3}
                    title="Gestão da montagem"
                    description="Foco em takt, postos, gargalos e saída aprovada"
                  />
                  <p className="text-sm text-slate-600">Ideal para reuniões diárias de produção, acompanhamento de perdas e tomada de decisão na linha de montagem.</p>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
                <CardContent className="p-5">
                  <SectionTitle
                    icon={Truck}
                    title="Fluxo de materiais"
                    description="Integração entre montagem e logística interna"
                  />
                  <p className="text-sm text-slate-600">Permite acompanhar impacto de kits, abastecimento e disponibilidade de componentes no desempenho da linha.</p>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-slate-200 bg-white shadow-sm">
                <CardContent className="p-5">
                  <SectionTitle
                    icon={LayoutDashboard}
                    title="Pronto para Vercel"
                    description="Base ideal para evoluir com dados reais da operação"
                  />
                  <p className="text-sm text-slate-600">Esse layout foi adaptado para linha de montagem e pode ser conectado a API, MES, ERP, banco de dados ou planilhas.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
