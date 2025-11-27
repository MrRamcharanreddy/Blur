import localforage from 'localforage';

// Initialize stores
const stores = {
  mesh: localforage.createInstance({ name: 'blur-syc', storeName: 'mesh_data' }),
  user: localforage.createInstance({ name: 'blur-syc', storeName: 'user_data' }),
  posts: localforage.createInstance({ name: 'blur-syc', storeName: 'posts_data' }),
  system: localforage.createInstance({ name: 'blur-syc', storeName: 'system_data' }),
};

export const storage = {
  mesh: {
    get: key => stores.mesh.getItem(key),
    set: (key, value) => stores.mesh.setItem(key, value),
    remove: key => stores.mesh.removeItem(key),
    clear: () => stores.mesh.clear(),
  },
  user: {
    get: key => stores.user.getItem(key),
    set: (key, value) => stores.user.setItem(key, value),
    remove: key => stores.user.removeItem(key),
  },
  posts: {
    get: key => stores.posts.getItem(key),
    set: (key, value) => stores.posts.setItem(key, value),
    getAll: async () => {
      const items = [];
      await stores.posts.iterate((value, key) => {
        items.push({ ...value, id: key });
      });
      return items;
    },
    remove: key => stores.posts.removeItem(key),
  },
  system: {
    get: key => stores.system.getItem(key),
    set: (key, value) => stores.system.setItem(key, value),
  },
};
