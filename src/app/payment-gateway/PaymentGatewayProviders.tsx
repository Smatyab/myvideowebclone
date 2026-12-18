"use client";
import { Provider } from "react-redux";
import store from "@/redux/store";
import { AuthProvider } from "@/components/authentication/AuthContext";

export default function PaymentGatewayProviders({ children }: { children: React.ReactNode }) {
    return (
        <Provider store={store}>
            <AuthProvider>
                {children}
            </AuthProvider>
        </Provider>
    );
}
