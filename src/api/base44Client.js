/**
 * Data layer — currently stubs for static/demo use.
 * To connect WooCommerce: replace makeEntity() methods with
 * WooCommerce REST API calls (wc/v3/products, wc/v3/orders, etc.)
 * without changing any UI components.
 */

const noop = async () => null;
const noopList = async () => [];

function makeEntity() {
  return {
    list: noopList,
    filter: noopList,
    get: noop,
    create: noop,
    update: noop,
    delete: noop,
    schema: async () => ({}),
  };
}

const entitiesProxy = new Proxy(
  { Product: makeEntity(), Order: makeEntity(), User: makeEntity() },
  { get(target, prop) { return prop in target ? target[prop] : makeEntity(); } }
);

export const base44 = {
  auth: {
    me: noop,
    isAuthenticated: async () => false,
    logout: (url) => { window.location.href = url || '/'; },
    redirectToLogin: () => {},
    updateMe: noop,
  },
  entities: entitiesProxy,
  integrations: {
    Core: {
      InvokeLLM: noop,
      SendEmail: noop,
      UploadFile: noop,
      GenerateImage: noop,
      ExtractDataFromUploadedFile: noop,
    },
  },
  functions: { invoke: noop },
  analytics: { track: () => {} },
};