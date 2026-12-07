import { useEffect, useMemo, useState } from 'react';
import {
  Check, CheckCheck, Circle, ClipboardList, Home, BriefcaseBusiness,
  Store, Plus, Search, Trash2, X, CalendarDays, ListTodo, Sparkles,
  ChevronRight, Clock3, PanelTop, Filter
} from 'lucide-react';

const STORAGE_KEY = 'todolist-app-tasks-v1';
const categories = [
  { value: 'Trabajo', icon: BriefcaseBusiness, tone: 'blue' },
  { value: 'Casa', icon: Home, tone: 'orange' },
  { value: 'Negocios', icon: Store, tone: 'purple' },
];

function readTasks() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}

function dateLabel(date) {
  return new Intl.DateTimeFormat('es-GT', { day: 'numeric', month: 'short' }).format(new Date(date));
}

export default function App() {
  const [tasks, setTasks] = useState(readTasks);
  const [filter, setFilter] = useState('Todas');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ title: '', description: '', category: 'Trabajo' });
  const [error, setError] = useState('');

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
    catch (err) { console.error('No se pudieron guardar las tareas:', err); }
  }, [tasks]);

  const pending = tasks.filter(t => !t.completed).length;
  const completed = tasks.length - pending;
  const visible = useMemo(() => tasks.filter(t => {
    const matchesFilter = filter === 'Todas' || (filter === 'Pendientes' ? !t.completed : filter === 'Completadas' ? t.completed : t.category === filter);
    const text = (t.title + ' ' + t.description).toLowerCase();
    return matchesFilter && text.includes(query.toLowerCase());
  }).sort((a,b) => Number(a.completed) - Number(b.completed) || b.createdAt - a.createdAt), [tasks, filter, query]);

  function addTask(e) {
    e.preventDefault();
    if (!form.title.trim()) { setError('Escribe el nombre de la tarea.'); return; }
    const task = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      completed: false,
      createdAt: Date.now()
    };
    setTasks(current => [task, ...current]);
    setForm({ title: '', description: '', category: 'Trabajo' });
    setError('');
    setModal(false);
  }

  function toggleTask(id) {
    setTasks(current => current.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    setSelected(current => current?.id === id ? { ...current, completed: !current.completed } : current);
  }

  function deleteTask(id) {
    setTasks(current => current.filter(t => t.id !== id));
    setSelected(null);
  }

  const activeCategory = categories.find(c => c.value === selected?.category);
  const SelectedIcon = activeCategory?.icon || ClipboardList;

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><CheckCheck size={22}/></div><span>todo<span className="brand-light">list</span></span></div>
      <div className="workspace-label">ESPACIO DE TRABAJO</div>
      <button className={`nav-item ${filter === 'Todas' ? 'active' : ''}`} onClick={() => {setFilter('Todas');setSelected(null)}}><PanelTop size={18}/> Resumen</button>
      <button className={`nav-item ${filter === 'Pendientes' ? 'active' : ''}`} onClick={() => {setFilter('Pendientes');setSelected(null)}}><ListTodo size={18}/> Mis tareas <span className="nav-count">{pending}</span></button>
      <button className={`nav-item ${filter === 'Completadas' ? 'active' : ''}`} onClick={() => {setFilter('Completadas');setSelected(null)}}><CheckCheck size={18}/> Completadas</button>
      <div className="workspace-label category-label">CATEGORÍAS</div>
      {categories.map(c => {const Icon=c.icon;return <button key={c.value} className={`nav-item ${filter===c.value?'active':''}`} onClick={()=>{setFilter(c.value);setSelected(null)}}><span className={`category-dot ${c.tone}`}></span>{c.value}</button>})}
      <div className="sidebar-bottom"><div className="tip-icon"><Sparkles size={17}/></div><strong>Un paso a la vez</strong><p>Organiza tus pendientes y celebra cada avance.</p></div>
    </aside>

    <main className="main-content">
      <header className="topbar"><div className="breadcrumb">Mi espacio <ChevronRight size={14}/> <strong>{filter === 'Todas' ? 'Resumen' : filter}</strong></div><div className="today"><CalendarDays size={16}/>{new Intl.DateTimeFormat('es-GT',{weekday:'long',day:'numeric',month:'long'}).format(new Date())}</div></header>
      <section className="page-heading"><div><div className="eyebrow">TU PRODUCTIVIDAD, EN ORDEN</div><h1>{filter === 'Todas' ? 'Buenos días 👋' : filter}</h1><p className="subtitle">{filter === 'Todas' ? 'Aquí tienes un vistazo de lo que tienes por hacer.' : 'Administra y mantén tus tareas al día.'}</p></div><button className="primary-btn" onClick={()=>setModal(true)}><Plus size={18}/> Nueva tarea</button></section>

      <section className="stats-grid">
        <div className="stat-card"><div className="stat-top"><span>Tareas totales</span><div className="stat-icon slate"><ClipboardList size={19}/></div></div><div className="stat-number">{tasks.length}</div><div className="stat-foot">En tu lista</div></div>
        <div className="stat-card"><div className="stat-top"><span>Pendientes</span><div className="stat-icon amber"><Clock3 size={19}/></div></div><div className="stat-number">{pending}</div><div className="stat-foot">Por completar</div></div>
        <div className="stat-card"><div className="stat-top"><span>Completadas</span><div className="stat-icon green"><Check size={19}/></div></div><div className="stat-number">{completed}</div><div className="stat-foot">¡Buen trabajo!</div></div>
      </section>

      <section className="tasks-panel">
        <div className="panel-heading"><div><h2>{filter === 'Todas' ? 'Tus tareas' : filter}</h2><p>Haz clic en una tarea para ver sus detalles.</p></div><div className="task-tools"><div className="search-box"><Search size={16}/><input aria-label="Buscar tareas" placeholder="Buscar tarea..." value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button className="clear-search" onClick={()=>setQuery('')}><X size={14}/></button>}</div><span className="result-count">{visible.length} tareas</span></div></div>
        <div className="filter-row"><Filter size={15}/>{['Todas','Pendientes','Completadas'].map(f=><button key={f} className={`filter-chip ${filter===f?'chosen':''}`} onClick={()=>{setFilter(f);setSelected(null)}}>{f}</button>)}</div>
        {visible.length ? <div className="task-list">{visible.map(task=>{const cat=categories.find(c=>c.value===task.category);const Icon=cat.icon;return <div className={`task-row ${task.completed?'is-complete':''} ${selected?.id===task.id?'selected':''}`} key={task.id}>
          <button className={`check-button ${task.completed?'checked':''}`} aria-label={task.completed?'Marcar pendiente':'Marcar completada'} onClick={()=>toggleTask(task.id)}>{task.completed?<Check size={15}/>:<span/>}</button>
          <button className="task-main" onClick={()=>setSelected(task)}>{/* React escapa el texto interpolado en JSX; no convertir datos de usuario a HTML. */}
          <span className="task-title">{task.title}</span><span className="task-description">{task.description || 'Sin descripción'}</span></button>
          <span className={`category-tag ${cat.tone}`}><Icon size={13}/>{task.category}</span><span className="task-date">{dateLabel(task.createdAt)}</span><button className="icon-button delete-button" aria-label="Eliminar tarea" onClick={()=>deleteTask(task.id)}><Trash2 size={16}/></button>
        </div>})}</div> : <div className="empty-state"><div className="empty-icon"><ClipboardList size={25}/></div><h3>{query?'No encontramos resultados':'Tu lista está despejada'}</h3><p>{query?'Prueba con otro término de búsqueda.':'Agrega una tarea para empezar a organizar tu día.'}</p>{!query&&<button className="secondary-btn" onClick={()=>setModal(true)}><Plus size={16}/> Crear primera tarea</button>}</div>}
      </section>
      <footer className="footer">ToDoList <span>•</span> Organiza tus tareas, alcanza tus objetivos.</footer>
    </main>

    {selected && <div className="detail-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null)}}><aside className="detail-panel"><div className="detail-header"><span>DETALLES DE TAREA</span><button className="icon-button" onClick={()=>setSelected(null)}><X size={19}/></button></div><div className="detail-category"><span className={`category-tag ${activeCategory?.tone}`}><SelectedIcon size={14}/>{selected.category}</span></div>{/* Los datos guardados también se muestran como texto, no como HTML ejecutable. */}
    <h2 className={selected.completed?'detail-done':''}>{selected.title}</h2><p className="detail-description">{selected.description || 'Esta tarea no tiene descripción.'}</p><div className="detail-meta"><span>Estado</span><strong className={selected.completed?'status-done':'status-pending'}>{selected.completed?'Completada':'Pendiente'}</strong></div><div className="detail-meta"><span>Fecha de creación</span><strong>{new Intl.DateTimeFormat('es-GT',{dateStyle:'long'}).format(new Date(selected.createdAt))}</strong></div><div className="detail-actions"><button className="primary-btn full-btn" onClick={()=>toggleTask(selected.id)}>{selected.completed?<Circle size={17}/>:<Check size={17}/>} {selected.completed?'Marcar como pendiente':'Marcar como completada'}</button><button className="danger-btn" onClick={()=>deleteTask(selected.id)}><Trash2 size={16}/> Eliminar tarea</button></div></aside></div>}

    {modal && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false)}}><form className="task-modal" onSubmit={addTask}><div className="modal-heading"><div><div className="eyebrow">NUEVO PENDIENTE</div><h2>Crear tarea</h2></div><button type="button" className="icon-button" onClick={()=>setModal(false)}><X size={20}/></button></div><label>Nombre de la tarea<input autoFocus maxLength={90} placeholder="Ej. Preparar presentación" value={form.title} onChange={e=>{setForm({...form,title:e.target.value});setError('')}}/></label>{error&&<span className="error-text">{error}</span>}<label>Descripción<textarea rows="4" maxLength={500} placeholder="Agrega algunos detalles..." value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label><label>Tipo de tarea<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(c=><option key={c.value}>{c.value}</option>)}</select></label><p className="security-note">Demostración: introduce etiquetas HTML para comprobar que se muestran literalmente y no se ejecutan.</p><button type="button" className="secondary-btn security-test-btn" onClick={()=>setForm({...form,title:"<img src=x onerror=alert(1)>",description:"Entrada de prueba XSS: React debe mostrar este contenido como texto, no interpretarlo como HTML."})}>Probar protección XSS</button><div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setModal(false)}>Cancelar</button><button type="submit" className="primary-btn"><Plus size={17}/> Guardar tarea</button></div></form></div>}
  </div>;
}
