export interface CurrentUser {
  name: string;
  roleLabel: string;
}

// TODO(backend): replace with the authenticated user (auth is not defined yet).
export const MOCK_CURRENT_USER: CurrentUser = {
  name: "Tomás Cárdenas",
  roleLabel: "Panel de admin",
};
