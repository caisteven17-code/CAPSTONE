// Mock Firebase for local-only operation
export const db = {
  collection: () => ({}),
  doc: () => ({}),
} as any;

export const auth = {
  get currentUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  },
  onAuthStateChanged: (callback: any) => {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    callback(user);
    return () => {};
  },
  signOut: async () => {
    localStorage.removeItem('currentUser');
    window.location.reload();
  }
} as any;
