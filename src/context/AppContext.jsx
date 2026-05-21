import React, { createContext, useState, useEffect, useRef } from 'react';

export const AppContext = createContext();

// ─── Helpers ───
const load = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
};

// ─── Default Data ───
const DEFAULT_USUARIOS = [
  { id: 1, name: "João da Silva", email: "joao@email.com", password: "senhaSegura123", telefone: "11988887777", endereco: "Av. Paulista, 1000" }
];
const DEFAULT_PETS = [
  { id: 1, name: "Max", type: "Cachorro", age: "2 anos", distance: "2 km", desc: "Muito brincalhão e ama passeios no parque.", img: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80", owner_id: 1, vacinado: true, castrado: true, cor: "Caramelo", ativo: true },
  { id: 2, name: "Luna", type: "Cachorro", age: "1 ano", distance: "5 km", desc: "Adora dormir o dia todo e dar muito carinho.", img: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80", owner_id: 1, vacinado: true, castrado: false, cor: "Preto", ativo: true },
  { id: 3, name: "Thor", type: "Cachorro", age: "3 meses", distance: "1 km", desc: "Um filhote cheio de energia procurando uma família.", img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80", owner_id: 2, vacinado: false, castrado: false, cor: "Dourado", ativo: true },
  { id: 4, name: "Bella", type: "Cachorro", age: "4 anos", distance: "8 km", desc: "Super dócil, já está castrada e vacinada.", img: "https://images.unsplash.com/photo-1537151608804-ea6f272a720e?auto=format&fit=crop&w=800&q=80", owner_id: 3, vacinado: true, castrado: true, cor: "Branco", ativo: true }
];
const DEFAULT_RESGATES = [
  { id: 201, localizacao: "Av. das Américas, RJ", descricao: "Cachorro ferido na BR", status: "Pendente" }
];

export const AppProvider = ({ children }) => {
  const channelRef = useRef(null);

  // ─── Raw React state (initialized from localStorage) ───
  const [activeUsers, setActiveUsers] = useState(1248);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });
  const [usuarios, _setUsuarios]     = useState(() => load('petmatch_usuarios', DEFAULT_USUARIOS));
  const [currentUser, _setCurrentUser] = useState(() => load('petmatch_current_user', null));
  const [pets, _setPets]             = useState(() => load('petmatch_pets', DEFAULT_PETS));
  const [adocoes, _setAdocoes]       = useState(() => load('petmatch_adocoes', []));
  const [resgates, _setResgates]     = useState(() => load('petmatch_resgates', DEFAULT_RESGATES));
  const [doacoes, _setDoacoes]       = useState(() => load('petmatch_doacoes', []));
  const [donationTotal, _setDonationTotal] = useState(() => load('petmatch_donation_total', 12000));

  // ─── UI-only state (not cross-tab) ───
  const [currentPetIndex, setCurrentPetIndex] = useState(0);
  const [showMatch, setShowMatch] = useState(false);
  const [matchedPet, setMatchedPet] = useState(null);

  // ─── Sync: write to localStorage + broadcast to other tabs ───
  const sync = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
    channelRef.current?.postMessage({ key, value });
  };

  // ─── Public setters (sync + broadcast) ───
  const setUsuarios     = (v) => { _setUsuarios(v);     sync('petmatch_usuarios', v); };
  const setCurrentUser  = (v) => { _setCurrentUser(v);  sync('petmatch_current_user', v); };
  const setPets         = (v) => { _setPets(v);         sync('petmatch_pets', v); };
  const setAdocoes      = (v) => { _setAdocoes(v);      sync('petmatch_adocoes', v); };
  const setResgates     = (v) => { _setResgates(v);     sync('petmatch_resgates', v); };
  const setDoacoes      = (v) => { _setDoacoes(v);      sync('petmatch_doacoes', v); };
  const setDonationTotal = (v) => { _setDonationTotal(v); sync('petmatch_donation_total', v); };

  // ─── BroadcastChannel: receive updates from other tabs ───
  useEffect(() => {
    try {
      channelRef.current = new BroadcastChannel('petmatch_realtime');
      channelRef.current.onmessage = ({ data: { key, value } }) => {
        // Use internal (_) setters to avoid re-broadcasting
        if (key === 'petmatch_usuarios')       _setUsuarios(value);
        else if (key === 'petmatch_current_user') _setCurrentUser(value);
        else if (key === 'petmatch_pets')      _setPets(value);
        else if (key === 'petmatch_adocoes')   _setAdocoes(value);
        else if (key === 'petmatch_resgates')  _setResgates(value);
        else if (key === 'petmatch_doacoes')   _setDoacoes(value);
        else if (key === 'petmatch_donation_total') _setDonationTotal(value);
      };
    } catch (e) {
      // BroadcastChannel not supported — fallback to storage events (Safari)
    }

    // Fallback: window storage event (fires in other tabs that don't have BroadcastChannel)
    const onStorage = ({ key, newValue }) => {
      if (!key || !newValue) return;
      try {
        const value = JSON.parse(newValue);
        if (key === 'petmatch_usuarios')       _setUsuarios(value);
        else if (key === 'petmatch_current_user') _setCurrentUser(value);
        else if (key === 'petmatch_pets')      _setPets(value);
        else if (key === 'petmatch_adocoes')   _setAdocoes(value);
        else if (key === 'petmatch_resgates')  _setResgates(value);
        else if (key === 'petmatch_doacoes')   _setDoacoes(value);
        else if (key === 'petmatch_donation_total') _setDonationTotal(value);
      } catch {}
    };
    window.addEventListener('storage', onStorage);

    return () => {
      channelRef.current?.close();
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  // ─── Active users randomizer ───
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveUsers(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // ─── Reset pet index if out of bounds ───
  const discoverablePets = pets.filter(p => {
    if (!p.ativo || p.owner_id === currentUser?.id) return false;
    // Hide from match if there is any pending or approved adoption
    const hasActiveAdoption = adocoes.some(ado => ado.pet_id === p.id && (ado.status === 'pendente' || ado.status === 'aprovada'));
    return !hasActiveAdoption;
  });
  useEffect(() => {
    if (currentPetIndex >= discoverablePets.length && discoverablePets.length > 0) {
      setCurrentPetIndex(0);
    }
  }, [discoverablePets.length]);

  // ─── Toast ───
  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast(t => ({ ...t, show: false })), 3000);
  };

  // ─── Auth ───
  const login = (email, password) => {
    const user = usuarios.find(u => u.email === email && u.password === password);
    if (user) { setCurrentUser(user); return true; }
    return false;
  };

  const register = (userData) => {
    if (usuarios.find(u => u.email === userData.email)) return false;
    const newUser = { id: Date.now(), ...userData };
    setUsuarios([...usuarios, newUser]);
    return true;
  };

  const logout = () => setCurrentUser(null);

  const updateProfile = (updatedData) => {
    const updatedUser = { ...currentUser, ...updatedData };
    setCurrentUser(updatedUser);
    setUsuarios(usuarios.map(u => u.id === updatedUser.id ? updatedUser : u));
  };

  const resetPassword = (email, newPassword) => {
    const idx = usuarios.findIndex(u => u.email === email);
    if (idx === -1) return false;
    const updated = [...usuarios];
    updated[idx] = { ...updated[idx], password: newPassword };
    setUsuarios(updated);
    return true;
  };

  // ─── Pets ───
  const addPet = (petData) => setPets([{ id: Date.now(), ativo: true, ...petData }, ...pets]);
  const updatePet = (id, petData) => setPets(pets.map(p => p.id === id ? { ...p, ...petData } : p));
  const removePet = (id) => setPets(pets.filter(p => p.id !== id));

  // ─── Swipe / Match ───
  const handleSwipe = (action) => {
    if (discoverablePets.length === 0) return;
    const safeIdx = currentPetIndex % discoverablePets.length;
    if (action === 'like') {
      if (Math.random() > 0.5) {
        setMatchedPet(discoverablePets[safeIdx]);
        setShowMatch(true);
      } else {
        showToast("Você curtiu o pet! Aguarde um match.", "success");
      }
    }
    if (safeIdx < discoverablePets.length - 1) {
      setCurrentPetIndex(safeIdx + 1);
    } else {
      setCurrentPetIndex(0);
      showToast("Você viu todos os pets disponíveis!", "success");
    }
  };

  // ─── Adoptions ───
  const requestAdoption = (pet) => {
    const newAdoption = {
      id: Date.now(),
      pet_id: pet.id,
      usuario_id: currentUser?.id || 1,
      petName: pet.name,
      img: pet.img,
      applicant: currentUser?.name || "Usuário",
      status: "pendente",
      time: "Agora mesmo"
    };
    setAdocoes([newAdoption, ...adocoes]);
  };

  const executeAdoption = (pet) => {
    requestAdoption(pet);
    setShowMatch(false);
    showToast(`Solicitação de adoção para ${pet.name} enviada!`, 'success');
  };

  const updateAdoptionStatus = (adoptionId, status, petId) => {
    setAdocoes(adocoes.map(ado => ado.id === adoptionId ? { ...ado, status } : ado));
    if (status === 'aprovada' && petId) updatePet(petId, { ativo: false });
  };

  // ─── Rescue ───
  const reportRescue = (rescueData) => {
    setResgates([{ id: Date.now(), status: 'Pendente', ...rescueData }, ...resgates]);
  };

  // ─── Donations ───
  const makeDonation = (donationData) => {
    setDoacoes([{ id: Date.now(), status_entrega: 'pendente', ...donationData }, ...doacoes]);
    setDonationTotal(donationTotal + Number(donationData.quantidade || 0));
  };

  const value = {
    activeUsers, toast, showToast,
    usuarios, currentUser, login, register, logout, updateProfile, resetPassword,
    pets, addPet, updatePet, removePet,
    discoverablePets, currentPetIndex, handleSwipe, showMatch, setShowMatch, matchedPet, executeAdoption,
    adocoes, requestAdoption, updateAdoptionStatus,
    resgates, reportRescue,
    doacoes, donationTotal, makeDonation
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
