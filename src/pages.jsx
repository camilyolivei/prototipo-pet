import React, { useState, useContext } from 'react';
import { User, MapPin, Edit, Trash2, Camera, Check, X, PawPrint, Heart, Gift, AlertCircle, ChevronRight, Save, Phone } from 'lucide-react';
import { AppContext } from './context/AppContext.jsx';

export const PageHeader = ({ title, subtitle }) => (
  <div className="page-header fade-in" style={{ marginBottom: '48px' }}>
    <h1 className="page-title" style={{ fontSize: '2.5rem', color: '#1f3024', fontFamily: "'Poppins', sans-serif" }}>{title}</h1>
    {subtitle && <p className="page-subtitle" style={{ fontSize: '1.1rem', color: '#6b7280', marginTop: '8px' }}>{subtitle}</p>}
  </div>
);

export const Dashboard = ({ setView }) => {
  const { activeUsers, pets, adocoes, resgates, donationTotal } = useContext(AppContext);
  const adocoesConcluidas = adocoes.filter(a => a.status === 'aprovada').length;
  const availablePets = pets.filter(p => p.ativo).length;

  const stats = [
    { label: 'Usuários Ativos', value: activeUsers.toLocaleString('pt-BR'), icon: <User size={24} />, color: '#1f3024', bg: '#f0f4f1' },
    { label: 'Pets Disponíveis', value: availablePets, icon: <PawPrint size={24} />, color: '#d16b47', bg: '#fdf4f0' },
    { label: 'Adoções Concluídas', value: adocoesConcluidas, icon: <Heart size={24} />, color: '#be4a8b', bg: '#f9f0f5' },
    { label: 'Doações', value: `R$ ${donationTotal.toLocaleString('pt-BR')}`, icon: <Gift size={24} />, color: '#4a8bbe', bg: '#f0f5f9' },
  ];

  return (
    <div className="fade-in">
      <PageHeader title="Bem-vindo de volta!" subtitle="Aqui está o resumo da sua plataforma PetMatch." />

      <div className="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card-premium">
            <div style={{ background: stat.bg, color: stat.color, padding: '16px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{stat.label}</p>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 700 }}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-cols">
        <div className="premium-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: "'Poppins', sans-serif" }}>Últimas Solicitações</h3>
            <button className="btn-text" onClick={() => setView('adoption')}>Ver todas</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {adocoes.slice(0, 4).map(ado => (
              <div key={ado.id} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', borderRadius: '16px', background: '#f9fafb' }}>
                <img src={ado.img} alt={ado.petName} style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700 }}>{ado.petName}</p>
                  <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Solicitado por {ado.applicant}</p>
                </div>
                <span className={`badge ${ado.status === 'aprovada' ? 'green' : 'orange'}`} style={{ textTransform: 'capitalize' }}>{ado.status}</span>
              </div>
            ))}
            {adocoes.length === 0 && <p style={{ color: '#6b7280', fontSize: '0.9rem' }}>Nenhuma adoção recente.</p>}
          </div>
        </div>

        <div className="premium-card" style={{ background: '#1f3024', color: 'white' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '24px', fontFamily: "'Poppins', sans-serif" }}>Resgates em Foco</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {resgates.slice(0, 2).map(res => (
              <div key={res.id} style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <p style={{ fontWeight: 700, marginBottom: '8px' }}>{res.descricao}</p>
                <p style={{ fontSize: '0.85rem', opacity: 0.8, display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MapPin size={14} /> {res.localizacao}
                </p>
              </div>
            ))}
            {resgates.length === 0 && <p style={{ opacity: 0.7 }}>Nenhum resgate ativo.</p>}
            <button className="btn-submit-premium" style={{ marginTop: '16px', background: 'white', color: '#1f3024' }} onClick={() => setView('rescue')}>
              Reportar novo resgate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PetList = ({ setView, setEditingPet }) => {
  const { pets, removePet, showToast, currentUser } = useContext(AppContext);
  const myPets = pets.filter(p => p.owner_id === currentUser?.id);

  return (
    <div className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px', flexWrap: 'wrap', gap: '20px' }}>
        <PageHeader title="Meus Pets" subtitle="Cadastre e gerencie seus animais para adoção" />
        <button className="btn-submit-premium" style={{ width: 'auto', padding: '0 32px', marginTop: 0 }} onClick={() => { setEditingPet(null); setView('pet_form'); }}>
          <PawPrint size={20} fill="white" /> Cadastrar Novo Pet
        </button>
      </div>

      <div className="cards-grid-premium">
        {myPets.map(pet => (
          <div key={pet.id} className="premium-card" style={{ padding: 0, overflow: 'hidden' }}>
            <img src={pet.img} alt={pet.name} style={{ width: '100%', height: '240px', objectFit: 'cover' }} />
            <div style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700 }}>{pet.name}</h3>
                <span className={`badge ${pet.ativo ? 'green' : 'gray'}`}>{pet.ativo ? 'Disponível' : 'Adotado'}</span>
              </div>
              <p style={{ color: '#6b7280', marginBottom: '24px' }}>{pet.type} • {pet.age}</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button className="btn-outline-premium" style={{ height: '48px', flex: 1, fontSize: '0.95rem', marginTop: 0 }} onClick={() => { setEditingPet(pet); setView('pet_form'); }}>Editar</button>
                <button className="btn-outline-premium" style={{ height: '48px', width: '48px', color: '#ef4444', marginTop: 0, padding: 0 }} onClick={() => { removePet(pet.id); showToast('Pet removido.'); }}><Trash2 size={18} /></button>
              </div>
            </div>
          </div>
        ))}
        {myPets.length === 0 && <p style={{ color: '#6b7280' }}>Nenhum pet cadastrado. Adicione um!</p>}
      </div>
    </div>
  );
};

export const PetForm = ({ setView, editingPet, setEditingPet }) => {
  const { addPet, updatePet, showToast, currentUser } = useContext(AppContext);
  const [formData, setFormData] = useState(
    editingPet || {
      name: '', type: '', age: '', desc: '', cor: '',
      vacinado: true, castrado: true,
      img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800'
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.age) return showToast("Preencha os campos obrigatórios!", "error");

    if (editingPet) {
      updatePet(editingPet.id, formData);
      showToast(`${formData.name} atualizado com sucesso!`);
    } else {
      addPet({ ...formData, owner_id: currentUser.id });
      showToast(`${formData.name} cadastrado com sucesso!`);
    }
    setEditingPet(null);
    setView('pets');
  };

  return (
    <div className="fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <button className="btn-text" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => { setEditingPet(null); setView('pets'); }}>
        <ChevronRight size={18} style={{ transform: 'rotate(180deg)' }} /> Voltar para lista
      </button>
      <PageHeader title={editingPet ? "Editar Pet" : "Cadastrar Pet"} subtitle={editingPet ? "Atualize as informações do seu animal." : "Preencha os dados do animal para encontrar um match."} />

      <div className="premium-card">
        <div style={{ background: '#f9fafb', border: '2px dashed #e5e7eb', borderRadius: '24px', padding: '48px', textAlign: 'center', marginBottom: '32px' }}>
          <Camera size={48} color="#9ca3af" style={{ marginBottom: '16px' }} />
          <p style={{ fontWeight: 600 }}>Upload de Imagem</p>
          <p style={{ fontSize: '0.9rem', color: '#6b7280' }}>Arraste ou clique para selecionar</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid-premium">
            <div className="input-wrapper-premium">
              <label className="label-premium">Nome do Pet</label>
              <input className="input-premium" style={{ padding: '0 24px' }} placeholder="Ex: Rex" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
            </div>
            <div className="input-wrapper-premium">
              <label className="label-premium">Espécie / Raça</label>
              <input className="input-premium" style={{ padding: '0 24px' }} placeholder="Ex: Golden Retriever" value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} required />
            </div>
          </div>
          <div className="form-grid-premium">
            <div className="input-wrapper-premium">
              <label className="label-premium">Idade</label>
              <input className="input-premium" style={{ padding: '0 24px' }} placeholder="Ex: 2 anos" value={formData.age} onChange={e => setFormData({ ...formData, age: e.target.value })} required />
            </div>
            <div className="input-wrapper-premium">
              <label className="label-premium">Cor</label>
              <input className="input-premium" style={{ padding: '0 24px' }} placeholder="Ex: Caramelo" value={formData.cor} onChange={e => setFormData({ ...formData, cor: e.target.value })} />
            </div>
          </div>
          <div className="input-wrapper-premium">
            <label className="label-premium">Sobre ele</label>
            <textarea className="input-premium" style={{ padding: '20px 24px', height: '120px', resize: 'none' }} placeholder="Conte um pouco sobre a personalidade..." value={formData.desc} onChange={e => setFormData({ ...formData, desc: e.target.value })} />
          </div>
          <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
            <button type="submit" className="btn-submit-premium" style={{ marginTop: 0 }}>{editingPet ? "Salvar Alterações" : "Salvar Cadastro"}</button>
            <button type="button" className="btn-outline-premium" style={{ marginTop: 0 }} onClick={() => { setEditingPet(null); setView('pets'); }}>Cancelar</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const AdoptionProcess = () => {
  const { adocoes, updateAdoptionStatus, showToast, pets, currentUser } = useContext(AppContext);
  const [activeTab, setActiveTab] = React.useState('sent');

  // Solicitações que EU fiz (quero adotar pets de outros)
  const sentAdoptions = adocoes.filter(ado => ado.usuario_id === currentUser?.id);

  // Solicitações que OUTROS fizeram para meus pets
  const receivedAdoptions = adocoes.filter(ado => {
    const pet = pets.find(p => p.id === ado.pet_id);
    return pet && pet.owner_id === currentUser?.id;
  });

  const statusStyle = (status) => {
    if (status === 'aprovada') return 'green';
    if (status === 'recusada') return 'gray';
    return 'orange';
  };

  return (
    <div className="fade-in">
      <PageHeader title="Adoções" subtitle="Acompanhe suas solicitações e as que recebeu" />

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '40px', background: '#f3f4f6', padding: '6px', borderRadius: '16px', width: 'fit-content' }}>
        <button
          onClick={() => setActiveTab('sent')}
          style={{
            padding: '12px 28px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem', fontFamily: "'Inter', sans-serif",
            background: activeTab === 'sent' ? '#1f3024' : 'transparent',
            color: activeTab === 'sent' ? 'white' : '#6b7280',
            transition: 'all 0.2s ease',
          }}
        >
          Minhas Solicitações
          {sentAdoptions.length > 0 && (
            <span style={{ marginLeft: '8px', background: activeTab === 'sent' ? 'rgba(255,255,255,0.2)' : '#d16b47', color: 'white', borderRadius: '20px', padding: '2px 8px', fontSize: '0.8rem' }}>
              {sentAdoptions.length}
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('received')}
          style={{
            padding: '12px 28px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem', fontFamily: "'Inter', sans-serif",
            background: activeTab === 'received' ? '#1f3024' : 'transparent',
            color: activeTab === 'received' ? 'white' : '#6b7280',
            transition: 'all 0.2s ease',
          }}
        >
          Solicitações Recebidas
          {receivedAdoptions.length > 0 && (
            <span style={{ marginLeft: '8px', background: activeTab === 'received' ? 'rgba(255,255,255,0.2)' : '#d16b47', color: 'white', borderRadius: '20px', padding: '2px 8px', fontSize: '0.8rem' }}>
              {receivedAdoptions.length}
            </span>
          )}
        </button>
      </div>

      {/* Minhas Solicitações */}
      {activeTab === 'sent' && (
        <>
          <div style={{ marginBottom: '24px', padding: '20px 24px', background: 'rgba(209,107,71,0.06)', borderLeft: '4px solid #d16b47', borderRadius: '0 12px 12px 0' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#1f3024', marginBottom: '4px', fontWeight: 600 }}>Pedidos que você fez</h3>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.5 }}>
              Aqui você acompanha o status dos pets de outros usuários que você demonstrou interesse em adotar através do "Match".
            </p>
          </div>

          <div className="cards-grid-premium">
            {sentAdoptions.map(ado => (
              <div key={ado.id} className="premium-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <span className={`badge ${statusStyle(ado.status)}`} style={{ textTransform: 'capitalize' }}>{ado.status}</span>
                  <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>{ado.time}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <img src={ado.img} alt={ado.petName} style={{ width: '72px', height: '72px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #f4f5f1' }} />
                  <div>
                    <h3 style={{ fontSize: '1.3rem', fontWeight: 700 }}>{ado.petName}</h3>
                    <p style={{ color: '#6b7280', fontSize: '0.9rem', marginTop: '4px' }}>
                      {ado.status === 'pendente' && '⏳ Aguardando resposta do tutor'}
                      {ado.status === 'aprovada' && '🎉 Parabéns! Sua adoção foi aprovada!'}
                      {ado.status === 'recusada' && '😔 Solicitação não aprovada desta vez.'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            {sentAdoptions.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 40px', color: '#6b7280' }}>
                <Heart size={48} color="#e5e7eb" style={{ margin: '0 auto 16px' }} />
                <p style={{ fontWeight: 600 }}>Nenhuma solicitação enviada ainda.</p>
                <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>Vá para a aba Match e encontre seu novo amigo!</p>
              </div>
            )}
          </div>
        </>
      )}

      {/* Solicitações Recebidas */}
      {activeTab === 'received' && (
        <>
          <div style={{ marginBottom: '24px', padding: '20px 24px', background: 'rgba(31,48,36,0.05)', borderLeft: '4px solid #1f3024', borderRadius: '0 12px 12px 0' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#1f3024', marginBottom: '4px', fontWeight: 600 }}>Pedidos para seus pets</h3>
            <p style={{ color: '#6b7280', fontSize: '0.9rem', lineHeight: 1.5 }}>
              Aqui você gerencia as solicitações de outras pessoas que desejam adotar os animais que você cadastrou em "Meus Pets". Você pode aprovar ou recusar cada pedido.
            </p>
          </div>
          <div className="cards-grid-premium">
            {receivedAdoptions.map(ado => (
              <div key={ado.id} className="premium-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                  <span className={`badge ${statusStyle(ado.status)}`} style={{ textTransform: 'capitalize' }}>{ado.status}</span>
                  <span style={{ fontSize: '0.85rem', color: '#6b7280' }}>{ado.time}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px' }}>
                  <img src={ado.img} alt={ado.petName} style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{ado.petName}</h3>
                    <p style={{ color: '#6b7280' }}>Solicitante: {ado.applicant}</p>
                  </div>
                </div>
                {ado.status === 'pendente' && (
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button className="btn-submit-premium" style={{ height: '48px', marginTop: 0, flex: 1 }} onClick={() => { updateAdoptionStatus(ado.id, 'aprovada', ado.pet_id); showToast('Adoção aprovada!'); }}>
                      <Check size={18} /> Aprovar
                    </button>
                    <button className="btn-outline-premium" style={{ height: '48px', marginTop: 0, width: '48px', color: '#ef4444', padding: 0 }} onClick={() => { updateAdoptionStatus(ado.id, 'recusada'); showToast('Solicitação recusada.', 'error'); }}>
                      <X size={18} />
                    </button>
                  </div>
                )}
              </div>
            ))}
            {receivedAdoptions.length === 0 && (
              <div style={{ textAlign: 'center', padding: '60px 40px', color: '#6b7280' }}>
                <PawPrint size={48} color="#e5e7eb" style={{ margin: '0 auto 16px' }} />
                <p style={{ fontWeight: 600 }}>Nenhuma solicitação recebida.</p>
                <p style={{ fontSize: '0.9rem', marginTop: '8px' }}>Cadastre pets para adoção e aguarde interessados!</p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export const Rescue = ({ setView }) => {
  const { reportRescue, showToast } = useContext(AppContext);
  const [formData, setFormData] = useState({ localizacao: '', descricao: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.localizacao || !formData.descricao) return showToast("Preencha todos os campos!", "error");
    reportRescue(formData);
    showToast('Equipe de resgate notificada!');
    setView('dashboard');
  };

  return (
    <div className="fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <PageHeader title="Central de Resgate" subtitle="Reporte animais em situação de risco" />
      <div className="premium-card" style={{ background: '#1f3024', color: 'white' }}>
        <p style={{ marginBottom: '32px', opacity: 0.8 }}>Sua ação pode salvar uma vida. Preencha os detalhes abaixo para notificar nossa equipe de campo.</p>
        <form onSubmit={handleSubmit}>
          <div className="input-wrapper-premium">
            <label className="label-premium" style={{ color: 'white' }}>Localização Exata</label>
            <input className="input-premium" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', padding: '0 24px' }} placeholder="Rua, Bairro, Ponto de Referência" value={formData.localizacao} onChange={e => setFormData({ ...formData, localizacao: e.target.value })} required />
          </div>
          <div className="input-wrapper-premium">
            <label className="label-premium" style={{ color: 'white' }}>Descrição da Situação</label>
            <textarea className="input-premium" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.2)', height: '120px', padding: '20px' }} placeholder="O que está acontecendo?" value={formData.descricao} onChange={e => setFormData({ ...formData, descricao: e.target.value })} required />
          </div>
          <button type="submit" className="btn-submit-premium" style={{ background: 'white', color: '#1f3024' }}>
            <AlertCircle size={18} /> Enviar Alerta de Resgate
          </button>
        </form>
      </div>
    </div>
  );
};

export const Donations = ({ setView }) => {
  const { makeDonation, showToast, currentUser } = useContext(AppContext);
  const [quantidade, setQuantidade] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseFloat(quantidade);
    if (!num || num <= 0) return showToast("Insira um valor válido.", "error");
    makeDonation({ usuario_id: currentUser.id, instituicao_id: 1, tipo_doacao_id: 1, quantidade: num });
    showToast('Sua doação foi computada com sucesso! ♥');
    setQuantidade('');
    setView('dashboard');
  };

  return (
    <div className="fade-in">
      <PageHeader title="Doações" subtitle="Ajude a manter nossa causa viva" />
      <div className="premium-card" style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ width: '80px', height: '80px', background: '#fdf4f0', color: '#d16b47', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <Gift size={40} />
        </div>
        <h3 style={{ fontSize: '1.8rem', marginBottom: '12px', fontFamily: "'Poppins', sans-serif" }}>Faça uma doação</h3>
        <p style={{ color: '#6b7280', marginBottom: '32px' }}>Cada centavo é destinado ao cuidado, alimentação e tratamento dos animais resgatados.</p>
        <form onSubmit={handleSubmit}>
          <div className="input-wrapper-premium">
            <input className="input-premium" style={{ textAlign: 'center', fontSize: '1.5rem', padding: '0 24px' }} placeholder="R$ 0,00" value={quantidade} onChange={e => setQuantidade(e.target.value)} type="number" step="0.01" required />
          </div>
          <button type="submit" className="btn-submit-premium"><Gift size={18} /> Doar Agora</button>
        </form>
      </div>
    </div>
  );
};

// ─── Avatar helper (reutilizável em outras partes do app) ───
export const UserAvatar = ({ user, size = 150, style = {} }) => {
  if (user?.avatar) {
    return (
      <img
        src={user.avatar}
        alt="Foto de perfil"
        style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', border: '4px solid #f4f5f1', ...style }}
      />
    );
  }
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: 'linear-gradient(135deg, #1f3024 0%, #3a5c42 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.4, border: '4px solid #f4f5f1',
      userSelect: 'none', flexShrink: 0, ...style
    }}>
      🐾
    </div>
  );
};

export const Profile = () => {
  const { currentUser, updateProfile, showToast, adocoes, doacoes } = useContext(AppContext);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = React.useRef(null);
  const [editData, setEditData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    telefone: currentUser?.telefone || '',
    endereco: currentUser?.endereco || '',
    avatar: currentUser?.avatar || null,
  });

  React.useEffect(() => {
    if (currentUser) {
      setEditData({
        name: currentUser.name || '',
        email: currentUser.email || '',
        telefone: currentUser.telefone || '',
        endereco: currentUser.endereco || '',
        avatar: currentUser.avatar || null,
      });
    }
  }, [currentUser]);

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) return showToast('Imagem muito grande. Máximo 5MB.', 'error');
    const reader = new FileReader();
    reader.onload = (ev) => setEditData(d => ({ ...d, avatar: ev.target.result }));
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    updateProfile(editData);
    setIsEditing(false);
    showToast('Perfil atualizado com sucesso!');
  };

  const approvedCount = adocoes.filter(a => a.status === 'aprovada' && a.usuario_id === currentUser?.id).length;
  const userDonationsCount = doacoes.filter(d => d.usuario_id === currentUser?.id).length;

  return (
    <div className="fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <PageHeader title="Meu Perfil" subtitle="Gerencie suas informações pessoais" />
      <div className="premium-card" style={{ textAlign: 'center' }}>

        {/* Avatar */}
        <div style={{ position: 'relative', width: '150px', height: '150px', margin: '0 auto 32px' }}>
          {isEditing ? (
            // No modo edição: clica no avatar para trocar foto
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handlePhotoChange}
              />
              <div
                onClick={() => fileInputRef.current?.click()}
                style={{
                  width: 150, height: 150, borderRadius: '50%', cursor: 'pointer',
                  overflow: 'hidden', position: 'relative',
                  border: '4px solid #1f3024',
                }}
              >
                <UserAvatar user={{ avatar: editData.avatar }} size={150} style={{ border: 'none' }} />
                {/* Overlay de hover */}
                <div style={{
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  background: 'rgba(0,0,0,0.45)', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center', gap: '6px',
                  color: 'white', fontSize: '0.8rem', fontWeight: 600,
                }}>
                  <Camera size={24} />
                  <span>Alterar foto</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <UserAvatar user={currentUser} size={150} />
              <button
                onClick={() => setIsEditing(true)}
                style={{
                  position: 'absolute', bottom: 4, right: 4,
                  background: '#1f3024', color: 'white', border: 'none',
                  borderRadius: '50%', width: '40px', height: '40px',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                }}
              >
                <Edit size={18} />
              </button>
            </>
          )}
        </div>

        {!isEditing ? (
          <>
            <h3 style={{ fontSize: '2rem', marginBottom: '8px', fontFamily: "'Poppins', sans-serif" }}>{currentUser?.name}</h3>
            <p style={{ color: '#6b7280', marginBottom: '32px' }}>{currentUser?.email}</p>
            <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
              <div style={{ padding: '20px', borderRadius: '20px', background: '#f9fafb', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <MapPin size={20} color="#6b7280" />
                <span>{currentUser?.endereco || 'Endereço não cadastrado'}</span>
              </div>
              <div style={{ padding: '20px', borderRadius: '20px', background: '#f9fafb', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Phone size={20} color="#6b7280" />
                <span>{currentUser?.telefone || 'Telefone não cadastrado'}</span>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', padding: '24px', background: '#f9fafb', borderRadius: '20px', marginBottom: '32px' }}>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#d16b47' }}>{adocoes.filter(a => a.usuario_id === currentUser?.id).length}</h4>
                <p style={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: 600 }}>Solicitações</p>
              </div>
              <div style={{ width: '1px', background: '#e5e7eb' }} />
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1f3024' }}>{approvedCount}</h4>
                <p style={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: 600 }}>Aprovadas</p>
              </div>
              <div style={{ width: '1px', background: '#e5e7eb' }} />
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827' }}>{userDonationsCount}</h4>
                <p style={{ fontSize: '0.85rem', color: '#6b7280', fontWeight: 600 }}>Doações</p>
              </div>
            </div>

            <button className="btn-outline-premium" style={{ marginTop: 0 }} onClick={() => setIsEditing(true)}><Edit size={16} /> Editar Perfil Completo</button>
          </>
        ) : (
          <div style={{ textAlign: 'left' }}>
            <div className="input-wrapper-premium"><label className="label-premium">Nome</label><input className="input-premium" style={{ padding: '0 24px' }} value={editData.name} onChange={e => setEditData({ ...editData, name: e.target.value })} /></div>
            <div className="input-wrapper-premium"><label className="label-premium">E-mail</label><input className="input-premium" style={{ padding: '0 24px' }} value={editData.email} disabled /></div>
            <div className="input-wrapper-premium"><label className="label-premium">Telefone</label><input className="input-premium" style={{ padding: '0 24px' }} value={editData.telefone} onChange={e => setEditData({ ...editData, telefone: e.target.value })} /></div>
            <div className="input-wrapper-premium"><label className="label-premium">Endereço</label><input className="input-premium" style={{ padding: '0 24px' }} value={editData.endereco} onChange={e => setEditData({ ...editData, endereco: e.target.value })} /></div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
              <button className="btn-submit-premium" style={{ marginTop: 0 }} onClick={handleSave}><Save size={16} /> Salvar</button>
              <button className="btn-outline-premium" style={{ marginTop: 0 }} onClick={() => setIsEditing(false)}>Cancelar</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
