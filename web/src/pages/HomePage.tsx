import { TextAlignStart, Search } from "lucide-react";
import Header from "../components/layouts/Header";

function HomePage() {
    return (
        <>
            <Header
                title="Home"
                left={<TextAlignStart strokeWidth={2.4} />}
                right={<Search strokeWidth={2.4} />}
            />
        </>
    );
}

export default HomePage;
