export type AdminScope =
  | "all"
  | "ho-kesavan-nagar"
  | "bo-ukt-malai"
  | "bo-thillai-nagar";

export const ADMIN_ACCOUNTS: {
  id: AdminScope;
  label: string;
  role: "owner" | "branch";
}[] = [
  { id: "all", label: "Owner / Super Admin (All Branches)", role: "owner" },
  { id: "ho-kesavan-nagar", label: "Kesavan Nagar (Head Office)", role: "branch" },
  { id: "bo-ukt-malai", label: "U.K.T. Malai Branch", role: "branch" },
  { id: "bo-thillai-nagar", label: "Thillai Nagar Branch", role: "branch" },
];

export const BRANCH_NAMES: Record<string, string> = {
  "ho-kesavan-nagar": "Kesavan Nagar (HO)",
  "bo-ukt-malai": "U.K.T. Malai",
  "bo-thillai-nagar": "Thillai Nagar",
};