import { useDispatch } from "react-redux";
import Header from "./components/header";
import Map from "./components/map";
import { useEffect } from "react";
import { getFlights } from "./redux/actions";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // sayfa yuklendigi anda ucuslari al
    dispatch(getFlights());

    // sayfa yuklendikten sonra her 30 saniyede bir api ye tekrar istek at
    const id = setInterval(() => dispatch(getFlights()), 300000);

    // kullanici sayfadan ayrilirsa tekrar eden interval i durdur.
    return () => clearInterval(id);
  }, [dispatch]);
  return (
    <div>
      <Header />

      <Map />
    </div>
  );
};

export default App;
