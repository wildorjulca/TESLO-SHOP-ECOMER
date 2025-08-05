import { create } from "zustand"

interface State {
    isSideMenuOpen: boolean
    closeSideMenu: () => void
    openSideMenu: () => void

}

export const useUIStore = create<State>()((set) => ({
    isSideMenuOpen: false,
    closeSideMenu: () => {
        set({ isSideMenuOpen: false })
    },
    openSideMenu: () => {
        set({ isSideMenuOpen: true })
    }
}))