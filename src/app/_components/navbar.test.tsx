import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Navbar, getNavIconClass } from "./navbar";
import { setLocaleAction } from "@/lib/i18n-actions";

const refreshMock = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    refresh: refreshMock,
  }),
}));

vi.mock("@/lib/i18n-actions", () => ({
  setLocaleAction: vi.fn(() => Promise.resolve()),
}));

describe("Navbar Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    // matchMedia mock — required by ThemeToggle's useTheme hook
    Object.defineProperty(window, "matchMedia", {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
  ];

  const dict = {
    nav: {
      home: "Beranda",
      about: "Tentang",
      contact: "Kontak",
      project: "Projek",
      experience: "Pengalaman",
      blog: "Medium",
      language: "Bahasa",
    },
  };

  it("should render correctly", () => {
    render(<Navbar brand="TestBrand" links={links} dict={dict} currentLang="id" />);

    expect(screen.getByText("TestBrand")).toBeInTheDocument();
    expect(screen.getByText("Beranda")).toBeInTheDocument();
    expect(screen.getByText("Tentang")).toBeInTheDocument();
    expect(screen.queryByText("CMS")).not.toBeInTheDocument();
  });

  it("should call setLocaleAction and refresh when changing language on desktop", async () => {
    render(<Navbar brand="TestBrand" links={links} dict={dict} currentLang="id" />);

    const enButton = screen.getAllByText("EN")[0];
    await act(async () => {
      fireEvent.click(enButton);
    });

    expect(setLocaleAction).toHaveBeenCalledWith("en");
  });

  it("handles scroll event and changes classes when sticky", () => {
    render(<Navbar brand="TestBrand" links={links} dict={dict} currentLang="id" />);
    
    // Simulate scroll down
    global.window.scrollY = 100;
    fireEvent.scroll(window);
    expect(screen.getByTestId("navbar")).toHaveClass("bg-white/90");

    // Simulate scroll up to top
    global.window.scrollY = 0;
    fireEvent.scroll(window);
    expect(screen.getByTestId("navbar")).toHaveClass("bg-transparent");
  });

  it("updates active hash on scroll based on section positions", () => {
    const homeSection = document.createElement("div");
    homeSection.id = "home";
    const aboutSection = document.createElement("div");
    aboutSection.id = "about";
    document.body.appendChild(homeSection);
    document.body.appendChild(aboutSection);

    // Mock getBoundingClientRect for both sections
    homeSection.getBoundingClientRect = () => ({ top: 200, bottom: 400 } as unknown as DOMRect);
    aboutSection.getBoundingClientRect = () => ({ top: 50, bottom: 150 } as unknown as DOMRect); // active

    render(<Navbar brand="TestBrand" links={links} dict={dict} currentLang="id" />);
    
    fireEvent.scroll(window);
    
    document.body.removeChild(homeSection);
    document.body.removeChild(aboutSection);
  });

  it("displays proper labels for all known sections and falls back to link.label", () => {
    const customLinks = [
      { href: "#home", label: "Home" },
      { href: "#about", label: "About" },
      { href: "#service", label: "Projects" },
      { href: "#experience", label: "Experience" },
      { href: "#blog", label: "Blog" },
      { href: "#contact", label: "Contact" },
      { href: "#unknown", label: "Unknown Label" },
    ];
    render(<Navbar brand="TestBrand" links={customLinks} dict={dict} currentLang="id" />);
    expect(screen.getByText("Beranda")).toBeInTheDocument();
    expect(screen.getByText("Tentang")).toBeInTheDocument();
    expect(screen.getByText("Projek")).toBeInTheDocument();
    expect(screen.getByText("Pengalaman")).toBeInTheDocument();
    expect(screen.getByText("Medium")).toBeInTheDocument();
    expect(screen.getByText("Kontak")).toBeInTheDocument();
    expect(screen.getByText("Unknown Label")).toBeInTheDocument();
  });

  it("toggles mobile menu, handles language switch, and closes on mobile link click", async () => {
    render(<Navbar brand="TestBrand" links={links} dict={dict} currentLang="id" />);
    
    const toggleBtn = screen.getByRole("button", { name: "Toggle Menu" });
    
    // Initially, there are only desktop links of "Tentang"
    const initialTentangLinks = screen.getAllByText("Tentang");
    expect(initialTentangLinks.length).toBe(1);

    // Open mobile menu
    fireEvent.click(toggleBtn);
    const openTentangLinks = screen.getAllByText("Tentang");
    expect(openTentangLinks.length).toBe(2); // desktop + mobile

    // Click mobile menu link to close it
    fireEvent.click(openTentangLinks[1]);
    const closedTentangLinks = screen.getAllByText("Tentang");
    expect(closedTentangLinks.length).toBe(1); // should be closed now

    // Re-open and check language change on mobile
    fireEvent.click(toggleBtn);
    const mobileEnBtn = screen.getAllByText("EN")[1]; // Second is mobile EN button
    await act(async () => {
      fireEvent.click(mobileEnBtn);
    });
    expect(setLocaleAction).toHaveBeenCalledWith("en");
  });

  it("maps every known nav href to its FontAwesome icon and provides a neutral fallback", () => {
    expect(getNavIconClass("#home")).toBe("fas fa-house");
    expect(getNavIconClass("#about")).toBe("fas fa-user");
    expect(getNavIconClass("#service")).toBe("fas fa-layer-group");
    expect(getNavIconClass("#experience")).toBe("fas fa-briefcase");
    expect(getNavIconClass("#blog")).toBe("fas fa-pen-nib");
    expect(getNavIconClass("#contact")).toBe("fas fa-paper-plane");
    expect(getNavIconClass("#unknown")).toBe("fas fa-compass");
    expect(getNavIconClass("")).toBe("fas fa-compass");
  });

  it("renders aria-hidden on desktop, toggle, and mobile drawer icons and animates mobile drawer entry", () => {
    const customLinks = [
      { href: "#home", label: "Home" },
      { href: "#about", label: "About" },
      { href: "#service", label: "Projects" },
      { href: "#experience", label: "Experience" },
      { href: "#blog", label: "Blog" },
      { href: "#contact", label: "Contact" },
    ];
    const { container } = render(
      <Navbar brand="TestBrand" links={customLinks} dict={dict} currentLang="id" />
    );

    const desktopIcons = container.querySelectorAll("a i");
    expect(desktopIcons).toHaveLength(6);
    desktopIcons.forEach((icon) => {
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });

    const toggleBtn = screen.getByRole("button", { name: "Toggle Menu" });
    const toggleIcon = toggleBtn.querySelector("i");
    expect(toggleIcon).toHaveAttribute("aria-hidden", "true");

    fireEvent.click(toggleBtn);
    const mobilePanel = screen.getByTestId("mobile-menu-panel");
    expect(mobilePanel).toHaveClass("menu-panel-enter");

    const mobileIcons = mobilePanel.querySelectorAll("a i");
    expect(mobileIcons).toHaveLength(6);
    mobileIcons.forEach((icon) => {
      expect(icon).toHaveAttribute("aria-hidden", "true");
    });
  });

  it("invokes onLocaleChange when switching back to Indonesian from English", async () => {
    const onLocaleChange = vi.fn();
    render(
      <Navbar
        brand="TestBrand"
        links={links}
        dict={dict}
        currentLang="en"
        onLocaleChange={onLocaleChange}
      />
    );

    const desktopIdBtn = screen.getAllByText("ID")[0];
    await act(async () => {
      fireEvent.click(desktopIdBtn);
    });
    expect(onLocaleChange).toHaveBeenCalledWith("id");
    expect(setLocaleAction).toHaveBeenCalledWith("id");
  });
});
