import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Register from "@/pages/Register";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import StoreFront from "@/pages/StoreFront";
import Pricing from "@/pages/Pricing";
import StoreList from "@/pages/StoreList";
import Reviews from "@/pages/Reviews";
import WhatsAppButton from "@/components/WhatsAppButton";

function Router() {
  return (
    <>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/register" component={Register} />
        <Route path="/login" component={Login} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/tienda/:slug" component={StoreFront} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/listado-de-tiendas" component={StoreList} />
        <Route path="/reviews" component={Reviews} />
        <Route component={NotFound} />
      </Switch>
      <WhatsAppButton />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
