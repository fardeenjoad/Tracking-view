import React, {
  createContext,
  useState,
  useContext,
  useEffect,
  ReactNode,
} from "react";
import { useUser, useAuth as useClerkAuth } from "@clerk/clerk-react";
import { useToast } from "@/hooks/use-toast";
import { setAuthTokenGetter } from "@/services/api";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { isSignedIn, user: clerkUser } = useUser();
  const clerkAuth = useClerkAuth();

  // Set the token getter for the API service
  useEffect(() => {
    const getToken = async () => {
      // Check if user is signed in before trying to get token
      console.log("Checking sign-in status:", { isSignedIn, clerkAuth });
      if (!isSignedIn) {
        console.log("User not signed in, returning null token");
        return null;
      }

      try {
        // Use the correct method to get the session token
        const token = await clerkAuth.getToken();
        console.log(
          "Retrieved Clerk token:",
          token ? "[TOKEN_PRESENT]" : "NULL"
        );
        return token;
      } catch (error) {
        console.error("Error getting token:", error);
        return null;
      }
    };

    setAuthTokenGetter(getToken);
  }, [clerkAuth, isSignedIn]);

  useEffect(() => {
    const initAuth = async () => {
      if (isSignedIn && clerkUser) {
        // Map Clerk user to our user structure
        const mappedUser: User = {
          id: clerkUser.id,
          name:
            `${clerkUser.firstName || ""} ${clerkUser.lastName || ""}`.trim() ||
            clerkUser.emailAddresses[0]?.emailAddress ||
            "",
          email: clerkUser.emailAddresses[0]?.emailAddress || "",
          role: (clerkUser.publicMetadata.role as string) || "staff",
        };

        setUser(mappedUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    initAuth();
  }, [isSignedIn, clerkUser]);

  const login = async (email: string, password: string) => {
    // With Clerk, login is handled by the Clerk component
    // This function is kept for compatibility but will show a message
    toast({
      title: "Login Information",
      description: "Login is handled by Clerk. Please use the login form.",
    });
  };

  const logout = () => {
    clerkAuth.signOut();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out.",
    });
  };

  const value = {
    user,
    login,
    logout,
    loading,
    isAuthenticated: !!user && isSignedIn,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Export the useAuth hook for backward compatibility
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
