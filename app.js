"use strict";

const DEFAULT_WEBHOOK_URL = "https://make.com";
const STORAGE_KEY = "registro_ventas_fullstack_v2";
const FIREBASE_CFG_KEY = "registro_ventas_firebase_cfg_v1";
const NOTEBOOK_KEY = "registro_ventas_notebook_v1";

// Datos reales de la hoja CLIENTES (TRABAJO FINAL.xlsx)
const INITIAL_CLIENTS = [
  { codigo: "CLI-001", ubicacion: "Cochabamba", tipo: "Antiguo" },
  { codigo: "CLI-002", ubicacion: "La Paz", tipo: "Antiguo" },
  { codigo: "CLI-003", ubicacion: "Cochabamba", tipo: "Nuevo" },
  { codigo: "CLI-004", ubicacion: "Santa Cruz", tipo: "Antiguo" },
  { codigo: "CLI-005", ubicacion: "Cochabamba", tipo: "Antiguo" },
  { codigo: "CLI-006", ubicacion: "La Paz", tipo: "Nuevo" },
  { codigo: "CLI-007", ubicacion: "Cochabamba", tipo: "Antiguo" },
  { codigo: "CLI-008", ubicacion: "Oruro", tipo: "Antiguo" },
  { codigo: "CLI-009", ubicacion: "Chuquisaca", tipo: "Nuevo" },
  { codigo: "CLI-010", ubicacion: "Tarija", tipo: "Antiguo" },
  { codigo: "CLI-011", ubicacion: "Potosí", tipo: "Antiguo" },
  { codigo: "CLI-012", ubicacion: "Cochabamba", tipo: "Nuevo" },
  { codigo: "CLI-013", ubicacion: "Santa Cruz", tipo: "Antiguo" },
  { codigo: "CLI-014", ubicacion: "Cochabamba", tipo: "Antiguo" },
  { codigo: "CLI-015", ubicacion: "Cochabamba", tipo: "Nuevo" },
  { codigo: "CLI-016", ubicacion: "Cochabamba", tipo: "Antiguo" },
  { codigo: "CLI-017", ubicacion: "La Paz", tipo: "Antiguo" },
  { codigo: "CLI-018", ubicacion: "Santa Cruz", tipo: "Nuevo" },
  { codigo: "CLI-019", ubicacion: "Oruro", tipo: "Antiguo" },
  { codigo: "CLI-020", ubicacion: "Potosí", tipo: "Antiguo" },
  { codigo: "CLI-021", ubicacion: "Chuquisaca", tipo: "Nuevo" },
  { codigo: "CLI-022", ubicacion: "Tarija", tipo: "Antiguo" },
  { codigo: "CLI-023", ubicacion: "Beni", tipo: "Antiguo" },
  { codigo: "CLI-024", ubicacion: "Pando", tipo: "Nuevo" },
  { codigo: "CLI-025", ubicacion: "Cochabamba", tipo: "Antiguo" },
  { codigo: "CLI-026", ubicacion: "La Paz", tipo: "Antiguo" },
  { codigo: "CLI-027", ubicacion: "Santa Cruz", tipo: "Nuevo" },
  { codigo: "CLI-028", ubicacion: "Oruro", tipo: "Antiguo" },
  { codigo: "CLI-029", ubicacion: "Potosí", tipo: "Antiguo" },
  { codigo: "CLI-030", ubicacion: "Chuquisaca", tipo: "Nuevo" },
  { codigo: "CLI-031", ubicacion: "Tarija", tipo: "Antiguo" },
  { codigo: "CLI-032", ubicacion: "Beni", tipo: "Antiguo" },
  { codigo: "CLI-033", ubicacion: "Pando", tipo: "Nuevo" },
  { codigo: "CLI-034", ubicacion: "Cochabamba", tipo: "Antiguo" },
  { codigo: "CLI-035", ubicacion: "La Paz", tipo: "Antiguo" },
  { codigo: "CLI-036", ubicacion: "Santa Cruz", tipo: "Nuevo" },
  { codigo: "CLI-037", ubicacion: "Oruro", tipo: "Antiguo" },
  { codigo: "CLI-038", ubicacion: "Potosí", tipo: "Antiguo" },
  { codigo: "CLI-039", ubicacion: "Chuquisaca", tipo: "Nuevo" },
  { codigo: "CLI-040", ubicacion: "Tarija", tipo: "Antiguo" },
  { codigo: "CLI-041", ubicacion: "Beni", tipo: "Antiguo" },
  { codigo: "CLI-042", ubicacion: "Pando", tipo: "Nuevo" },
  { codigo: "CLI-043", ubicacion: "Cochabamba", tipo: "Antiguo" },
  { codigo: "CLI-044", ubicacion: "La Paz", tipo: "Antiguo" },
  { codigo: "CLI-045", ubicacion: "Santa Cruz", tipo: "Nuevo" },
  { codigo: "CLI-046", ubicacion: "Oruro", tipo: "Antiguo" },
  { codigo: "CLI-047", ubicacion: "Potosí", tipo: "Antiguo" },
  { codigo: "CLI-048", ubicacion: "Chuquisaca", tipo: "Nuevo" },
  { codigo: "CLI-049", ubicacion: "Tarija", tipo: "Antiguo" },
  { codigo: "CLI-050", ubicacion: "Beni", tipo: "Antiguo" },
];

// Datos reales de la hoja PRODUCTOS (TRABAJO FINAL.xlsx)
const INITIAL_PRODUCTS = [
  { id: "PRD-001", nombre: "Jugo de Naranja 500 cc", precio: 4, stock: 480 },
  { id: "PRD-002", nombre: "Jugo de Naranja 1000 cc", precio: 8, stock: 350 },
  { id: "PRD-003", nombre: "Jugo de Naranja 2000 cc", precio: 14, stock: 220 },
  { id: "PRD-004", nombre: "Jugo de Durazno 500 cc", precio: 4, stock: 410 },
  { id: "PRD-005", nombre: "Jugo de Durazno 1000 cc", precio: 8, stock: 300 },
  { id: "PRD-006", nombre: "Jugo de Durazno 2000 cc", precio: 14, stock: 15 },
  { id: "PRD-007", nombre: "Jugo de Manzana 1000 cc", precio: 8, stock: 270 },
  { id: "PRD-008", nombre: "Jugo de Manzana 2000 cc", precio: 14, stock: 180 },
  { id: "PRD-009", nombre: "Jugo de Mango 500 cc", precio: 5, stock: 0 },
  { id: "PRD-010", nombre: "Jugo de Mango 1000 cc", precio: 8, stock: 260 },
  { id: "PRD-011", nombre: "Jugo de Maracuyá 1000 cc", precio: 9, stock: 190 },
  { id: "PRD-012", nombre: "Jugo de Piña 500 cc", precio: 4, stock: 330 },
  { id: "PRD-013", nombre: "Jugo de Uva 1000 cc", precio: 8, stock: 240 },
  { id: "PRD-014", nombre: "Jugo Multifrutas 2000 cc", precio: 15, stock: 120 },
];

// Pedidos iniciales reales de la hoja RESPUESTA (ORD-2 a ORD-11)
const INITIAL_ORDERS = [
  {
    numeroOrden: "ORD-11",
    fecha: "2026-12-04",
    codigoCliente: "CLI-003",
    ubicacion: "Cochabamba",
    tipoCliente: "Nuevo",
    idProducto: "PRD-006",
    tipoProducto: "Jugo de Durazno 2000 cc",
    cantidad: 40,
    precioVenta: 14,
    totalVenta: 560,
    estado: "F",
    alerta:
      "La cantidad solicitada (40) supera el stock disponible (15). Pedido retenido para revisión humana.",
    webhookStatus: "Excel RESPUESTA",
    createdAtMs: 11,
  },
  {
    numeroOrden: "ORD-10",
    fecha: "2026-12-04",
    codigoCliente: "CLI-006",
    ubicacion: "La Paz",
    tipoCliente: "Nuevo",
    idProducto: "PRD-005",
    tipoProducto: "Jugo de Durazno 1000 cc",
    cantidad: 20,
    precioVenta: 8,
    totalVenta: 160,
    estado: "OK",
    alerta: "",
    webhookStatus: "Excel RESPUESTA",
    createdAtMs: 10,
  },
  {
    numeroOrden: "ORD-9",
    fecha: "2026-12-03",
    codigoCliente: "CLI-009",
    ubicacion: "Chuquisaca",
    tipoCliente: "Nuevo",
    idProducto: "PRD-011",
    tipoProducto: "Jugo de Maracuyá 1000 cc",
    cantidad: 30,
    precioVenta: 9,
    totalVenta: 270,
    estado: "OK",
    alerta: "",
    webhookStatus: "Excel RESPUESTA",
    createdAtMs: 9,
  },
  {
    numeroOrden: "ORD-8",
    fecha: "2026-12-03",
    codigoCliente: "CLI-013",
    ubicacion: "Santa Cruz",
    tipoCliente: "Antiguo",
    idProducto: "PRD-014",
    tipoProducto: "Jugo Multifrutas 2000 cc",
    cantidad: 25,
    precioVenta: 15,
    totalVenta: 375,
    estado: "OK",
    alerta: "",
    webhookStatus: "Excel RESPUESTA",
    createdAtMs: 8,
  },
  {
    numeroOrden: "ORD-7",
    fecha: "2026-12-02",
    codigoCliente: "CLI-007",
    ubicacion: "Cochabamba",
    tipoCliente: "Antiguo",
    idProducto: "PRD-012",
    tipoProducto: "Jugo de Piña 500 cc",
    cantidad: 35,
    precioVenta: 4,
    totalVenta: 140,
    estado: "OK",
    alerta: "",
    webhookStatus: "Excel RESPUESTA",
    createdAtMs: 7,
  },
  {
    numeroOrden: "ORD-6",
    fecha: "2026-12-02",
    codigoCliente: "CLI-010",
    ubicacion: "Tarija",
    tipoCliente: "Antiguo",
    idProducto: "PRD-010",
    tipoProducto: "Jugo de Mango 1000 cc",
    cantidad: 70,
    precioVenta: 8,
    totalVenta: 560,
    estado: "OK",
    alerta: "",
    webhookStatus: "Excel RESPUESTA",
    createdAtMs: 6,
  },
  {
    numeroOrden: "ORD-5",
    fecha: "2026-12-02",
    codigoCliente: "CLI-005",
    ubicacion: "Cochabamba",
    tipoCliente: "Antiguo",
    idProducto: "PRD-005",
    tipoProducto: "Jugo de Durazno 1000 cc",
    cantidad: 30,
    precioVenta: 8,
    totalVenta: 240,
    estado: "OK",
    alerta: "",
    webhookStatus: "Excel RESPUESTA",
    createdAtMs: 5,
  },
  {
    numeroOrden: "ORD-4",
    fecha: "2026-12-01",
    codigoCliente: "CLI-004",
    ubicacion: "Santa Cruz",
    tipoCliente: "Antiguo",
    idProducto: "PRD-001",
    tipoProducto: "Jugo de Naranja 500 cc",
    cantidad: 120,
    precioVenta: 4,
    totalVenta: 480,
    estado: "OK",
    alerta: "",
    webhookStatus: "Excel RESPUESTA",
    createdAtMs: 4,
  },
  {
    numeroOrden: "ORD-3",
    fecha: "2026-12-01",
    codigoCliente: "CLI-002",
    ubicacion: "La Paz",
    tipoCliente: "Antiguo",
    idProducto: "PRD-001",
    tipoProducto: "Jugo de Naranja 500 cc",
    cantidad: 60,
    precioVenta: 4,
    totalVenta: 240,
    estado: "OK",
    alerta: "",
    webhookStatus: "Excel RESPUESTA",
    createdAtMs: 3,
  },
  {
    numeroOrden: "ORD-2",
    fecha: "2026-12-01",
    codigoCliente: "CLI-001",
    ubicacion: "Cochabamba",
    tipoCliente: "Antiguo",
    idProducto: "PRD-002",
    tipoProducto: "Jugo de Naranja 1000 cc",
    cantidad: 40,
    precioVenta: 8,
    totalVenta: 320,
    estado: "OK",
    alerta: "",
    webhookStatus: "Excel RESPUESTA",
    createdAtMs: 2,
  },
];

const SECTION_META = {
  "nuevo-pedido": {
    title: "Registro de Nuevo Pedido",
    subtitle: "Envía pedidos a Make (el cerebro), analiza alertas con Gemini y sincroniza con Firebase.",
  },
  pedidos: {
    title: "Pedidos Procesados",
    subtitle: "Historial de ventas validadas, alertas OK / F y respuestas de Make + Gemini.",
  },
  productos: {
    title: "Catálogo de Jugos y Stock",
    subtitle: "Inventario real importado de PRODUCTOS (sincronizable con Firestore).",
  },
  clientes: {
    title: "Directorio de Clientes",
    subtitle: "50 clientes registrados con ubicación y clasificación (Antiguo / Nuevo).",
  },
  gemini: {
    title: "Gemini & NotebookLM",
    subtitle: "Conecta tu cuaderno Notebook y consulta análisis inteligente sobre tus datos.",
  },
  conexiones: {
    title: "Firebase & Make (Arquitectura)",
    subtitle: "Configura tu proyecto Firebase Firestore y el Webhook de Make sin editar código.",
  },
};

let state = loadState();
let currentOrderFilter = "ALL";
let firestoreDb = null;
let firestoreUnsubscribes = [];

function createDefaultState() {
  return {
    clients: INITIAL_CLIENTS.map((c) => ({ ...c })),
    products: INITIAL_PRODUCTS.map((p) => ({ ...p })),
    orders: INITIAL_ORDERS.map((o) => ({ ...o })),
    nextOrderNumber: 12,
    webhookUrl: DEFAULT_WEBHOOK_URL,
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.orders) || !Array.isArray(parsed.products)) {
      return createDefaultState();
    }
    return parsed;
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignorar límites de almacenamiento
  }
}

function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add("hidden"), 3800);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function switchSection(sectionId) {
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === sectionId);
  });
  document.querySelectorAll(".view-section").forEach((sec) => {
    sec.classList.toggle("active", sec.id === `section-${sectionId}`);
  });

  const meta = SECTION_META[sectionId];
  if (meta) {
    document.getElementById("page-title").textContent = meta.title;
    document.getElementById("page-subtitle").textContent = meta.subtitle;
  }
  document.getElementById("sidebar").classList.remove("open");
}

function updateStackIndicators() {
  const fbDot = document.getElementById("dot-firebase");
  const fbLabel = document.getElementById("status-firebase-label");
  const fbBadge = document.getElementById("firebase-conn-badge");
  const topPill = document.getElementById("top-storage-pill");

  if (firestoreDb) {
    fbDot.classList.add("live");
    fbLabel.textContent = "Firestore en vivo";
    fbBadge.className = "badge badge-ok";
    fbBadge.textContent = "Conectado";
    topPill.textContent = "Modo: Firebase Firestore + Make";
  } else {
    fbDot.classList.remove("live");
    fbLabel.textContent = "Local";
    fbBadge.className = "badge badge-neutral";
    fbBadge.textContent = "No conectado";
    topPill.textContent = "Modo: Local + Webhook Make";
  }

  const makeLabel = document.getElementById("status-make-label");
  const url = state.webhookUrl || DEFAULT_WEBHOOK_URL;
  makeLabel.textContent = url.includes("hook.") ? "Webhook activo" : "URL base";
}

/* ==================== FIREBASE FIRESTORE ==================== */
function clearFirestoreListeners() {
  firestoreUnsubscribes.forEach((unsub) => {
    try {
      unsub();
    } catch {
      // ignore
    }
  });
  firestoreUnsubscribes = [];
}

function connectFirebaseFromConfig(cfg, showFeedback = true) {
  if (typeof firebase === "undefined") {
    if (showFeedback) {
      showToast("SDK de Firebase no disponible (verifica tu conexión a internet).");
    }
    return false;
  }

  if (!cfg || !cfg.apiKey || !cfg.projectId) {
    if (showFeedback) {
      showToast("El firebaseConfig debe incluir al menos apiKey y projectId.");
    }
    return false;
  }

  try {
    clearFirestoreListeners();
    if (!firebase.apps.length) {
      firebase.initializeApp(cfg);
    } else {
      const currentOpts = firebase.app().options || {};
      if (currentOpts.projectId !== cfg.projectId) {
        firebase.app().delete().then(() => {
          firebase.initializeApp(cfg);
          attachFirestoreListeners();
        });
        localStorage.setItem(FIREBASE_CFG_KEY, JSON.stringify(cfg));
        return true;
      }
    }

    firestoreDb = firebase.firestore();
    localStorage.setItem(FIREBASE_CFG_KEY, JSON.stringify(cfg));
    attachFirestoreListeners();
    updateStackIndicators();
    if (showFeedback) {
      showToast(`Conectado a Firebase proyecto: ${cfg.projectId}`);
    }
    return true;
  } catch (err) {
    if (showFeedback) {
      showToast(`Error conectando Firebase: ${err.message}`);
    }
    return false;
  }
}

function attachFirestoreListeners() {
  if (!firestoreDb) return;
  clearFirestoreListeners();

  const unsubOrders = firestoreDb
    .collection("pedidos")
    .orderBy("createdAtMs", "desc")
    .onSnapshot(
      (snap) => {
        if (!snap.empty) {
          state.orders = snap.docs.map((doc) => doc.data());
          const maxNum = state.orders.reduce((max, o) => {
            const match = String(o.numeroOrden || "").match(/(\d+)$/);
            return match ? Math.max(max, Number(match[1])) : max;
          }, 11);
          state.nextOrderNumber = Math.max(state.nextOrderNumber, maxNum + 1);
          saveState();
          renderKPIs();
          renderOrdersTables();
        }
      },
      (err) => {
        console.warn("Error leyendo pedidos de Firestore:", err.message);
      }
    );

  const unsubProducts = firestoreDb
    .collection("productos")
    .orderBy("id")
    .onSnapshot(
      (snap) => {
        if (!snap.empty) {
          state.products = snap.docs.map((doc) => doc.data());
          saveState();
          populateSelects();
          updateValidationPreview();
          renderProductsGrid();
        }
      },
      (err) => {
        console.warn("Error leyendo productos de Firestore:", err.message);
      }
    );

  firestoreUnsubscribes.push(unsubOrders, unsubProducts);
}

async function seedFirestoreWithExcelData() {
  if (!firestoreDb) {
    showToast("Primero conecta tu configuración de Firebase.");
    return;
  }

  try {
    const batch = firestoreDb.batch();

    state.clients.forEach((c) => {
      batch.set(firestoreDb.collection("clientes").doc(c.codigo), c);
    });
    state.products.forEach((p) => {
      batch.set(firestoreDb.collection("productos").doc(p.id), p);
    });
    state.orders.forEach((o) => {
      batch.set(firestoreDb.collection("pedidos").doc(o.numeroOrden), {
        ...o,
        createdAtMs: o.createdAtMs || Date.now(),
      });
    });

    await batch.commit();
    showToast("¡Datos del Excel subidos a Firestore (clientes, productos y pedidos)!");
  } catch (err) {
    showToast(`No se pudo subir a Firestore: ${err.message}`);
  }
}

async function persistOrderToFirestore(order, productToUpdate) {
  if (!firestoreDb) return false;
  try {
    await firestoreDb.collection("pedidos").doc(order.numeroOrden).set(order);
    if (order.estado === "OK" && productToUpdate) {
      await firestoreDb
        .collection("productos")
        .doc(productToUpdate.id)
        .update({ stock: productToUpdate.stock });
    }
    return true;
  } catch (err) {
    console.warn("Error guardando en Firestore:", err.message);
    return false;
  }
}

/* ==================== FORMULARIO Y VALIDACIÓN ==================== */
function populateSelects() {
  const clientSelect = document.getElementById("order-client");
  const productSelect = document.getElementById("order-product");

  const prevClient = clientSelect.value;
  const prevProduct = productSelect.value;

  clientSelect.innerHTML = state.clients
    .map(
      (c) =>
        `<option value="${c.codigo}">${c.codigo} — ${c.ubicacion} (${c.tipo})</option>`
    )
    .join("");

  productSelect.innerHTML = state.products
    .map(
      (p) =>
        `<option value="${p.id}">${p.id} — ${p.nombre} | Bs ${p.precio} (Stock: ${p.stock})</option>`
    )
    .join("");

  clientSelect.value =
    prevClient && state.clients.some((c) => c.codigo === prevClient)
      ? prevClient
      : "CLI-001";
  productSelect.value =
    prevProduct && state.products.some((p) => p.id === prevProduct)
      ? prevProduct
      : "PRD-002";
}

function getSelectedClientAndProduct() {
  const manualMode = document.getElementById("toggle-manual-mode").checked;
  const codigoCliente = manualMode
    ? document.getElementById("order-client-manual").value.trim().toUpperCase()
    : document.getElementById("order-client").value;
  const idProducto = manualMode
    ? document.getElementById("order-product-manual").value.trim().toUpperCase()
    : document.getElementById("order-product").value;
  const cantidad = Number(document.getElementById("order-quantity").value);
  const fecha = document.getElementById("order-date").value || getTodayISO();

  return { codigoCliente, idProducto, cantidad, fecha };
}

function validateOrderData({ codigoCliente, idProducto, cantidad }) {
  const client = state.clients.find((c) => c.codigo === codigoCliente);
  const product = state.products.find((p) => p.id === idProducto);
  const reasons = [];

  if (!client) {
    reasons.push(`Cliente '${codigoCliente || "(vacío)"}' no existe en el sistema.`);
  } else if (!client.ubicacion || !client.ubicacion.trim()) {
    reasons.push(`La ubicación del cliente '${codigoCliente}' está vacía.`);
  }

  if (!product) {
    reasons.push(`Producto '${idProducto || "(vacío)"}' no existe en el catálogo.`);
  } else if (!Number.isFinite(cantidad) || cantidad <= 0) {
    reasons.push("La cantidad solicitada debe ser mayor a 0.");
  } else if (cantidad > product.stock) {
    reasons.push(
      `La cantidad solicitada (${cantidad}) supera el stock disponible (${product.stock}).`
    );
  }

  const estado = reasons.length === 0 ? "OK" : "F";
  const precioVenta = product ? product.precio : 0;
  const validQty = Number.isFinite(cantidad) && cantidad > 0 ? cantidad : 0;
  const totalVenta = validQty * precioVenta;

  return {
    client,
    product,
    estado,
    alerta: reasons.join(" "),
    precioVenta,
    totalVenta,
    cantidad: validQty,
  };
}

function updateValidationPreview() {
  const input = getSelectedClientAndProduct();
  const result = validateOrderData(input);

  document.getElementById("preview-client-info").textContent = result.client
    ? `${result.client.codigo} · ${result.client.ubicacion} (${result.client.tipo})`
    : `${input.codigoCliente || "—"} · No registrado`;

  document.getElementById("preview-product-info").textContent = result.product
    ? `Bs ${result.product.precio} · Stock: ${result.product.stock} u.`
    : `${input.idProducto || "—"} · No registrado`;

  document.getElementById("preview-total").textContent = `Bs ${result.totalVenta.toFixed(2)}`;

  const statusBox = document.getElementById("preview-status-box");
  const statusText = document.getElementById("preview-status-text");
  const badge = statusBox.querySelector(".badge");

  if (result.estado === "OK") {
    badge.className = "badge badge-ok";
    badge.textContent = "OK";
    statusText.textContent = "Reglas de cliente y stock aprobadas.";
  } else {
    badge.className = "badge badge-f";
    badge.textContent = "F";
    statusText.textContent = result.alerta;
  }
}

/* ==================== MAKE WEBHOOK ==================== */
async function sendWebhookPost(url, payload) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const rawText = await response.text().catch(() => "");
    let parsedJson = null;
    try {
      if (rawText && rawText.trim().startsWith("{")) {
        parsedJson = JSON.parse(rawText);
      }
    } catch {
      parsedJson = null;
    }

    return {
      ok: response.ok,
      statusLabel: `Make HTTP ${response.status}`,
      parsedJson,
      detail: response.ok
        ? `Make recibió el pedido y respondió (HTTP ${response.status}).${
            rawText && !parsedJson ? ` Mensaje: ${rawText.slice(0, 120)}` : ""
          }`
        : `El endpoint respondió HTTP ${response.status}. Verifica que sea tu URL de Custom Webhook (ej. https://hook.us1.make.com/...).`,
    };
  } catch (err) {
    return {
      ok: false,
      statusLabel: "POST enviado (CORS/Red)",
      parsedJson: null,
      detail: `Se intentó el POST JSON hacia ${url} (${err.message}). El pedido se validó y guardó localmente.`,
    };
  }
}

async function handleOrderSubmit(event) {
  event.preventDefault();

  const submitBtn = document.getElementById("btn-submit-order");
  const spinner = document.getElementById("submit-spinner");
  const webhookUrl =
    document.getElementById("webhook-url-input").value.trim() || DEFAULT_WEBHOOK_URL;

  state.webhookUrl = webhookUrl;
  document.getElementById("make-url-config").value = webhookUrl;
  updateStackIndicators();

  const input = getSelectedClientAndProduct();
  const validation = validateOrderData(input);
  const numeroOrden = `ORD-${state.nextOrderNumber}`;
  state.nextOrderNumber += 1;

  const payload = {
    numero_orden: numeroOrden,
    fecha_ingreso: input.fecha,
    codigo_cliente: input.codigoCliente,
    ubicacion: validation.client ? validation.client.ubicacion : "",
    tipo_cliente: validation.client ? validation.client.tipo : "",
    id_producto: input.idProducto,
    tipo_producto: validation.product ? validation.product.nombre : "",
    cantidad_vendida: validation.cantidad,
    precio_venta: validation.precioVenta,
    total_venta: validation.totalVenta,
    estado_alerta: validation.estado,
    alerta: validation.alerta,
    timestamp: new Date().toISOString(),
  };

  document.getElementById("json-preview").textContent = JSON.stringify(payload, null, 2);

  submitBtn.disabled = true;
  spinner.classList.remove("hidden");

  const webhookResult = await sendWebhookPost(webhookUrl, payload);

  submitBtn.disabled = false;
  spinner.classList.add("hidden");

  // Si Make devolvió un JSON en Webhook Response, priorizamos su estado y alerta Gemini
  let finalEstado = validation.estado;
  let finalAlerta = validation.alerta;

  if (webhookResult.parsedJson) {
    const resp = webhookResult.parsedJson;
    const makeEstado = resp.estado_alerta || resp.estado;
    if (makeEstado === "OK" || makeEstado === "F") {
      finalEstado = makeEstado;
    }
    const makeAlerta = resp.alerta_gemini || resp.alerta || resp.mensaje;
    if (makeAlerta) {
      finalAlerta = String(makeAlerta);
    }
  }

  if (finalEstado === "OK" && validation.product) {
    validation.product.stock = Math.max(0, validation.product.stock - validation.cantidad);
  }

  const newOrder = {
    numeroOrden,
    fecha: input.fecha,
    codigoCliente: input.codigoCliente,
    ubicacion: payload.ubicacion,
    tipoCliente: payload.tipo_cliente,
    idProducto: input.idProducto,
    tipoProducto: payload.tipo_producto,
    cantidad: validation.cantidad,
    precioVenta: validation.precioVenta,
    totalVenta: validation.totalVenta,
    estado: finalEstado,
    alerta: finalAlerta,
    webhookStatus: webhookResult.statusLabel,
    createdAtMs: Date.now(),
  };

  state.orders.unshift(newOrder);
  saveState();

  const savedInFirestore = await persistOrderToFirestore(newOrder, validation.product);

  const webhookBadge = document.getElementById("webhook-badge");
  const webhookFeedback = document.getElementById("webhook-feedback");
  webhookBadge.className = `badge ${webhookResult.ok ? "badge-ok" : "badge-warn"}`;
  webhookBadge.textContent = webhookResult.statusLabel;
  webhookFeedback.textContent =
    webhookResult.detail + (savedInFirestore ? " · Sincronizado con Firestore." : "");

  const geminiBox = document.getElementById("last-gemini-box");
  const geminiText = document.getElementById("last-gemini-text");
  if (finalAlerta) {
    geminiBox.classList.remove("hidden");
    geminiText.textContent = finalAlerta;
  } else {
    geminiBox.classList.remove("hidden");
    geminiText.textContent = `Orden ${numeroOrden} aprobada sin observaciones (cliente y stock verificados).`;
  }

  populateSelects();
  updateValidationPreview();
  renderKPIs();
  renderOrdersTables();
  renderProductsGrid();

  showToast(`Pedido ${numeroOrden} procesado (${finalEstado}).`);
}

/* ==================== RENDER TABLAS Y VISTAS ==================== */
function renderKPIs() {
  const total = state.orders.length;
  const okOrders = state.orders.filter((o) => o.estado === "OK");
  const fOrders = state.orders.filter((o) => o.estado === "F");
  const totalRevenue = okOrders.reduce((sum, o) => sum + Number(o.totalVenta || 0), 0);

  document.getElementById("kpi-total").textContent = String(total);
  document.getElementById("kpi-ok").textContent = String(okOrders.length);
  document.getElementById("kpi-f").textContent = String(fOrders.length);
  document.getElementById("kpi-revenue").textContent = `Bs ${totalRevenue.toLocaleString("es-BO")}`;
  document.getElementById("nav-orders-count").textContent = String(total);
}

function renderOrdersTables() {
  const recentTbody = document.getElementById("recent-orders-tbody");
  const fullTbody = document.getElementById("orders-tbody");
  const search = document.getElementById("search-orders").value.trim().toLowerCase();

  recentTbody.innerHTML = state.orders
    .slice(0, 5)
    .map(
      (o) => `
      <tr>
        <td><strong>${escapeHtml(o.numeroOrden)}</strong></td>
        <td>${escapeHtml(o.codigoCliente)}</td>
        <td>${escapeHtml(o.idProducto)}</td>
        <td>${o.cantidad}</td>
        <td><span class="badge ${o.estado === "OK" ? "badge-ok" : "badge-f"}">${o.estado}</span></td>
      </tr>
    `
    )
    .join("");

  const filtered = state.orders.filter((o) => {
    const matchesFilter = currentOrderFilter === "ALL" || o.estado === currentOrderFilter;
    const haystack = [
      o.numeroOrden,
      o.codigoCliente,
      o.ubicacion,
      o.idProducto,
      o.tipoProducto,
      o.estado,
      o.alerta,
    ]
      .join(" ")
      .toLowerCase();
    return matchesFilter && (!search || haystack.includes(search));
  });

  if (filtered.length === 0) {
    fullTbody.innerHTML = `
      <tr>
        <td colspan="9" style="text-align:center;color:var(--text-muted);padding:24px;">
          No hay pedidos que coincidan con el filtro actual.
        </td>
      </tr>
    `;
    return;
  }

  fullTbody.innerHTML = filtered
    .map(
      (o) => `
      <tr>
        <td><strong>${escapeHtml(o.numeroOrden)}</strong></td>
        <td>${escapeHtml(o.fecha)}</td>
        <td><strong>${escapeHtml(o.codigoCliente)}</strong></td>
        <td>
          ${escapeHtml(o.ubicacion || "Sin ubicación")}
          <span class="cell-sub">${escapeHtml(o.tipoCliente || "Desconocido")}</span>
        </td>
        <td>
          <strong>${escapeHtml(o.idProducto)}</strong>
          <span class="cell-sub">${escapeHtml(o.tipoProducto || "Producto no encontrado")}</span>
        </td>
        <td>${o.cantidad}</td>
        <td><strong>Bs ${Number(o.totalVenta).toFixed(2)}</strong></td>
        <td><span class="badge ${o.estado === "OK" ? "badge-ok" : "badge-f"}">${o.estado}</span></td>
        <td>
          <span class="badge badge-neutral">${escapeHtml(o.webhookStatus || "Local")}</span>
          <div class="alert-detail-text" style="margin-top:6px;">
            ${escapeHtml(o.alerta || "Validación correcta")}
          </div>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderProductsGrid() {
  const grid = document.getElementById("products-grid");
  const query = document.getElementById("search-products").value.trim().toLowerCase();
  const filtered = state.products.filter(
    (p) => !query || p.id.toLowerCase().includes(query) || p.nombre.toLowerCase().includes(query)
  );

  grid.innerHTML = filtered
    .map((p) => {
      const pct = Math.min(100, Math.round((p.stock / 500) * 100));
      let stockClass = "";
      let stockBadge = `<span class="badge badge-ok">Disponible</span>`;
      if (p.stock === 0) {
        stockClass = "empty";
        stockBadge = `<span class="badge badge-f">Agotado</span>`;
      } else if (p.stock <= 25) {
        stockClass = "low";
        stockBadge = `<span class="badge badge-warn">Stock bajo</span>`;
      }

      return `
        <article class="product-card">
          <div class="product-card-top">
            <span class="product-id">${escapeHtml(p.id)}</span>
            ${stockBadge}
          </div>
          <h4 class="product-name">${escapeHtml(p.nombre)}</h4>
          <div class="product-meta">
            <span>Precio: <strong>Bs ${p.precio}</strong></span>
            <span>Stock: <strong>${p.stock} u.</strong></span>
          </div>
          <div class="stock-bar">
            <div class="stock-fill ${stockClass}" style="width: ${pct}%"></div>
          </div>
          <button type="button" class="btn-secondary" onclick="window.useProductInForm('${p.id}')">
            Pedir este jugo
          </button>
        </article>
      `;
    })
    .join("");
}

function renderClientsTable() {
  const tbody = document.getElementById("clients-tbody");
  const query = document.getElementById("search-clients").value.trim().toLowerCase();
  const typeFilter = document.getElementById("filter-client-type").value;

  const filtered = state.clients.filter((c) => {
    const matchesType = typeFilter === "ALL" || c.tipo === typeFilter;
    const matchesQuery =
      !query ||
      c.codigo.toLowerCase().includes(query) ||
      c.ubicacion.toLowerCase().includes(query);
    return matchesType && matchesQuery;
  });

  tbody.innerHTML = filtered
    .map(
      (c) => `
      <tr>
        <td><strong>${escapeHtml(c.codigo)}</strong></td>
        <td>${escapeHtml(c.ubicacion)}</td>
        <td>
          <span class="badge ${c.tipo === "Nuevo" ? "badge-warn" : "badge-ok"}">
            ${escapeHtml(c.tipo)}
          </span>
        </td>
        <td>
          <button type="button" class="btn-link" onclick="window.useClientInForm('${c.codigo}')">
            Crear pedido →
          </button>
        </td>
      </tr>
    `
    )
    .join("");
}

/* ==================== GEMINI & NOTEBOOKLM ==================== */
function loadNotebookSettings() {
  try {
    const raw = localStorage.getItem(NOTEBOOK_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    document.getElementById("notebook-url-input").value = data.url || "";
    document.getElementById("notebook-notes-input").value = data.notes || "";
    updateNotebookBadge(data.url);
  } catch {
    // ignore
  }
}

function updateNotebookBadge(url) {
  const dot = document.getElementById("dot-notebook");
  const sideLabel = document.getElementById("status-notebook-label");
  const badge = document.getElementById("notebook-badge");
  const openBtn = document.getElementById("btn-open-notebook");

  if (url && url.trim()) {
    dot.classList.add("live");
    sideLabel.textContent = "Enlazado";
    badge.className = "badge badge-ok";
    badge.textContent = "Notebook vinculado";
    openBtn.href = url.trim();
  } else {
    dot.classList.remove("live");
    sideLabel.textContent = "Sin enlace";
    badge.className = "badge badge-neutral";
    badge.textContent = "Sin enlace";
    openBtn.href = "https://notebooklm.google.com/";
  }
}

function appendChatMessage(role, text) {
  const box = document.getElementById("gemini-chat-box");
  const div = document.createElement("div");
  div.className = `chat-msg ${role}`;
  div.textContent = text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function buildLocalGeminiAnswer(question) {
  const q = question.toLowerCase();
  const lowStock = state.products.filter((p) => p.stock <= 25);
  const fOrders = state.orders.filter((o) => o.estado === "F");
  const okOrders = state.orders.filter((o) => o.estado === "OK");

  if (q.includes("stock") || q.includes("agotado") || q.includes("crítico")) {
    if (lowStock.length === 0) return "Todos los jugos tienen stock saludable (> 25 unidades).";
    return (
      "Productos con stock crítico o agotado:\n" +
      lowStock.map((p) => `• ${p.id} (${p.nombre}): ${p.stock} unidades`).join("\n")
    );
  }

  if (q.includes("alerta") || q.includes(" f")) {
    if (fOrders.length === 0) return "No hay pedidos retenidos con alerta F actualmente.";
    return (
      `Hay ${fOrders.length} pedido(s) con estado F:\n` +
      fOrders
        .map((o) => `• ${o.numeroOrden} (${o.codigoCliente} / ${o.idProducto}): ${o.alerta}`)
        .join("\n")
    );
  }

  if (q.includes("vendido") || q.includes("top") || q.includes("venta")) {
    const totals = {};
    okOrders.forEach((o) => {
      totals[o.tipoProducto] = (totals[o.tipoProducto] || 0) + Number(o.cantidad || 0);
    });
    const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    if (sorted.length === 0) return "Aún no hay ventas OK registradas.";
    return (
      "Ranking de jugos más vendidos (pedidos OK):\n" +
      sorted.slice(0, 4).map(([name, qty], i) => `${i + 1}. ${name}: ${qty} u.`).join("\n")
    );
  }

  const revenue = okOrders.reduce((s, o) => s + Number(o.totalVenta || 0), 0);
  return (
    `Resumen actual de REGISTRO DE VENTAS:\n` +
    `• Pedidos totales: ${state.orders.length} (${okOrders.length} OK, ${fOrders.length} F)\n` +
    `• Ventas confirmadas: Bs ${revenue.toLocaleString("es-BO")}\n` +
    `• Productos en riesgo de stock: ${lowStock.map((p) => p.id).join(", ") || "Ninguno"}`
  );
}

async function handleGeminiQuestion(question) {
  appendChatMessage("user", question);
  const apiKey = document.getElementById("gemini-apikey-input").value.trim();

  if (!apiKey) {
    const answer = buildLocalGeminiAnswer(question);
    appendChatMessage("bot", answer);
    return;
  }

  try {
    const context = {
      resumen_pedidos: {
        total: state.orders.length,
        ok: state.orders.filter((o) => o.estado === "OK").length,
        f: state.orders.filter((o) => o.estado === "F").length,
      },
      productos: state.products,
      ultimos_pedidos: state.orders.slice(0, 10),
      notas_notebook: document.getElementById("notebook-notes-input").value.trim(),
    };

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Eres el asistente de la empresa de jugos REGISTRO DE VENTAS. Responde en español, breve y preciso, usando SOLO estos datos:\n${JSON.stringify(
                    context
                  )}\n\nPregunta: ${question}`,
                },
              ],
            },
          ],
        }),
      }
    );

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    appendChatMessage("bot", text || buildLocalGeminiAnswer(question));
  } catch (err) {
    appendChatMessage(
      "bot",
      `No se pudo consultar la API de Gemini (${err.message}). Respuesta local:\n${buildLocalGeminiAnswer(
        question
      )}`
    );
  }
}

/* ==================== ACCIONES GLOBALES E INIT ==================== */
window.useClientInForm = function (codigoCliente) {
  document.getElementById("toggle-manual-mode").checked = false;
  toggleManualMode(false);
  document.getElementById("order-client").value = codigoCliente;
  updateValidationPreview();
  switchSection("nuevo-pedido");
};

window.useProductInForm = function (idProducto) {
  document.getElementById("toggle-manual-mode").checked = false;
  toggleManualMode(false);
  document.getElementById("order-product").value = idProducto;
  updateValidationPreview();
  switchSection("nuevo-pedido");
};

function toggleManualMode(isManual) {
  document.getElementById("client-select-wrap").classList.toggle("hidden", isManual);
  document.getElementById("product-select-wrap").classList.toggle("hidden", isManual);
  document.getElementById("client-manual-wrap").classList.toggle("hidden", !isManual);
  document.getElementById("product-manual-wrap").classList.toggle("hidden", !isManual);
}

function init() {
  document.getElementById("order-date").value = getTodayISO();
  const url = state.webhookUrl || DEFAULT_WEBHOOK_URL;
  document.getElementById("webhook-url-input").value = url;
  document.getElementById("make-url-config").value = url;

  populateSelects();
  updateValidationPreview();
  renderKPIs();
  renderOrdersTables();
  renderProductsGrid();
  renderClientsTable();
  loadNotebookSettings();

  // Reconectar Firebase si ya estaba guardado
  try {
    const savedCfgRaw = localStorage.getItem(FIREBASE_CFG_KEY);
    if (savedCfgRaw) {
      document.getElementById("firebase-config-input").value = savedCfgRaw;
      connectFirebaseFromConfig(JSON.parse(savedCfgRaw), false);
    }
  } catch {
    // ignore
  }
  updateStackIndicators();

  appendChatMessage(
    "bot",
    "Hola 👋 Soy el asistente Gemini de REGISTRO DE VENTAS. Pregúntame sobre el stock crítico, las alertas F o los jugos más vendidos."
  );

  // Navegación
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.section));
  });
  document.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.addEventListener("click", () => switchSection(btn.dataset.jump));
  });
  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });

  // Formulario de pedidos
  document.getElementById("order-form").addEventListener("submit", handleOrderSubmit);
  document.getElementById("toggle-manual-mode").addEventListener("change", (e) => {
    toggleManualMode(e.target.checked);
    updateValidationPreview();
  });

  [
    "order-client",
    "order-product",
    "order-quantity",
    "order-date",
    "order-client-manual",
    "order-product-manual",
  ].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateValidationPreview);
    document.getElementById(id).addEventListener("change", updateValidationPreview);
  });

  document.getElementById("btn-test-alert").addEventListener("click", () => {
    document.getElementById("toggle-manual-mode").checked = false;
    toggleManualMode(false);
    document.getElementById("order-client").value = "CLI-003";
    document.getElementById("order-product").value = "PRD-006";
    document.getElementById("order-quantity").value = "40";
    updateValidationPreview();
    showToast("Ejemplo de alerta F cargado (CLI-003 · PRD-006 · 40 u.).");
  });

  document.getElementById("btn-copy-json").addEventListener("click", async () => {
    const text = document.getElementById("json-preview").textContent;
    try {
      await navigator.clipboard.writeText(text);
      showToast("JSON copiado al portapapeles.");
    } catch {
      showToast("No se pudo copiar automáticamente.");
    }
  });

  // Filtros
  document.getElementById("search-orders").addEventListener("input", renderOrdersTables);
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentOrderFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderOrdersTables();
    });
  });
  document.getElementById("search-products").addEventListener("input", renderProductsGrid);
  document.getElementById("search-clients").addEventListener("input", renderClientsTable);
  document.getElementById("filter-client-type").addEventListener("change", renderClientsTable);

  // NotebookLM & Gemini Chat
  document.getElementById("btn-save-notebook").addEventListener("click", () => {
    const url = document.getElementById("notebook-url-input").value.trim();
    const notes = document.getElementById("notebook-notes-input").value.trim();
    localStorage.setItem(NOTEBOOK_KEY, JSON.stringify({ url, notes }));
    updateNotebookBadge(url);
    showToast("Configuración de Gemini Notebook guardada.");
  });

  document.querySelectorAll(".chip-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleGeminiQuestion(btn.dataset.prompt));
  });

  document.getElementById("gemini-chat-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("gemini-question-input");
    const q = input.value.trim();
    if (!q) return;
    input.value = "";
    handleGeminiQuestion(q);
  });

  // Conexiones Firebase & Make
  document.getElementById("btn-connect-firebase").addEventListener("click", () => {
    const raw = document.getElementById("firebase-config-input").value.trim();
    if (!raw) {
      showToast("Pega tu objeto firebaseConfig en formato JSON.");
      return;
    }
    try {
      const cfg = JSON.parse(raw);
      connectFirebaseFromConfig(cfg, true);
    } catch {
      showToast("El texto no es un JSON válido. Asegúrate de usar comillas dobles en las claves.");
    }
  });

  document.getElementById("btn-seed-firestore").addEventListener("click", seedFirestoreWithExcelData);

  document.getElementById("btn-disconnect-firebase").addEventListener("click", () => {
    clearFirestoreListeners();
    firestoreDb = null;
    localStorage.removeItem(FIREBASE_CFG_KEY);
    updateStackIndicators();
    showToast("Firebase desconectado; trabajando en modo local.");
  });

  document.getElementById("btn-save-make-url").addEventListener("click", () => {
    const newUrl = document.getElementById("make-url-config").value.trim() || DEFAULT_WEBHOOK_URL;
    state.webhookUrl = newUrl;
    document.getElementById("webhook-url-input").value = newUrl;
    saveState();
    updateStackIndicators();
    showToast("URL del Webhook de Make actualizada.");
  });

  // Restablecer
  document.getElementById("btn-reset-data").addEventListener("click", () => {
    const keepUrl = state.webhookUrl;
    state = createDefaultState();
    state.webhookUrl = keepUrl;
    saveState();
    populateSelects();
    updateValidationPreview();
    renderKPIs();
    renderOrdersTables();
    renderProductsGrid();
    renderClientsTable();
    showToast("Datos restablecidos según TRABAJO FINAL.xlsx.");
  });
}

document.addEventListener("DOMContentLoaded", init);
