import AppRouter from "./routers/AppRouter";
import { ThemeProvider } from "./contexts/theme";
import { ModalProvider } from "./contexts/modal";
import { CurrencyProvider } from "./contexts/currency";
import { TablesProvider } from "./contexts/tables";
import { ProductsProvider } from "./contexts/products";
import { ExpensesProvider } from "./contexts/expenses";
import { SalesProvider } from "./contexts/sales";

function App() {
  return (
    <ThemeProvider>
      <CurrencyProvider>
        <TablesProvider>
          <ProductsProvider>
            <ExpensesProvider>
              <SalesProvider>
                <ModalProvider>
                  <AppRouter />
                </ModalProvider>
              </SalesProvider>
            </ExpensesProvider>
          </ProductsProvider>
        </TablesProvider>
      </CurrencyProvider>
    </ThemeProvider>
  );
}

export default App;
