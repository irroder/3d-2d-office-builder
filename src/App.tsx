import { useState } from "react";
import {
	Routes,
	Route,
	useLocation,
	useNavigate,
	useParams,
} from "react-router-dom";
import { SpaceSetup } from "./features/admin/SpaceSetup";
import { EditorView } from "./components/EditorView";
import { AnnotateMarkers } from "./features/admin/AnnotateMarkers";
import { BookingView } from "./features/booking/BookingView";
import { ReviewEditor } from "./features/review/ReviewEditor";
import { MapPlacement } from "./features/map/MapPlacement";
import Silk from "./components/Silk";
import Auth from "./components/Auth";

// Главная страница с красивым дизайном
function LandingPage() {
	const [isOverlayVisible, setIsOverlayVisible] = useState(false);
	const navigate = useNavigate();

	const handlePognaliClick = () => {
		setIsOverlayVisible(true);
	};

	const handleCloseOverlay = () => {
		setIsOverlayVisible(false);
	};

	const handleAuthComplete = () => {
		// После успешной авторизации переходим к setup
		setIsOverlayVisible(false);
		navigate("/setup");
	};

	return (
		<div className="fixed inset-0 bg-white overflow-hidden">
			<div className="fixed top-8 left-13 right-13 z-10 flex items-center justify-between">
				<nav className="flex items-center gap-12 font-['PPRader'] text-[25px]">
					<span className="relative text-black cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-[2px] after:bg-[#1daff7] after:transition-all after:duration-300 hover:after:w-full hover:after:left-0 hover:text-[#1daff7]">
						Optimizirovano
					</span>
					<span className="text-gray-400">///</span>
					<span className="relative text-black cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-[2px] after:bg-[#1daff7] after:transition-all after:duration-300 hover:after:w-full hover:after:left-0 hover:text-[#1daff7]">
						Krasivo
					</span>
					<span className="text-gray-400">///</span>
					<span className="relative text-black cursor-pointer after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:w-0 after:h-[2px] after:bg-[#1daff7] after:transition-all after:duration-300 hover:after:w-full hover:after:left-0 hover:text-[#1daff7]">
						By 7/31 teams
					</span>
				</nav>

				<button
					onClick={handlePognaliClick}
					className="bg-transparent cursor-pointer text-black px-4 py-2 font-['PPRader'] text-[25px] transition-all duration-300 hover:text-[#1daff7] hover:scale-105 flex items-center gap-2"
				>
					Pognali <span className="text-[#1daff7]">→</span>
				</button>
			</div>

			<div className="min-h-screen pt-40 bg-white overflow-hidden">
				<div className="max-w-[1920px] mx-auto px-13">
					<div className="flex justify-center">
						<div className="relative w-full max-w-[1500px] h-[771px] rounded-[30px] overflow-hidden z-[5]">
							<Silk
								speed={5}
								scale={1}
								color="#1daff7"
								noiseIntensity={2.5}
								rotation={0}
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Auth компонент с обработчиком завершения */}
			<Auth
				isVisible={isOverlayVisible}
				onClose={handleCloseOverlay}
				onAuthComplete={handleAuthComplete}
			/>
		</div>
	);
}

// Header только для внутренних страниц
function InternalHeader() {
	const loc = useLocation();
	const navigate = useNavigate();
	const canGoBack = loc.pathname !== "/setup";

	return (
		<header className="fixed top-0 inset-x-0 h-16 z-50 glass-panel">
			<div className="h-full mx-auto max-w-7xl px-8 flex items-center justify-between">
				<div className="flex items-center gap-8">
					{canGoBack && (
						<button
							className="text-[16px] text-gray-700 hover:text-[#1daff7] transition-colors duration-300"
							onClick={() => navigate(-1)}
						>
							← Nazad
						</button>
					)}

					<button
						onClick={() => navigate("/")}
						className="text-[25px] font-medium text-black hover:text-[#1daff7] transition-colors duration-300"
					>
						Booking System
					</button>
				</div>

				<nav className="flex items-center gap-8">
					<span className="text-[16px] underline-hover text-gray-600 cursor-pointer">
						Optimizirovano
					</span>
					<span className="text-gray-300">///</span>
					<span className="text-[16px] underline-hover text-gray-600 cursor-pointer">
						Krasivo
					</span>
					<span className="text-gray-300">///</span>
					<span className="text-[16px] underline-hover text-gray-600 cursor-pointer">
						By 7/31 teams
					</span>
				</nav>
			</div>
		</header>
	);
}

// Компоненты маршрутов
function SetupRoute() {
	const navigate = useNavigate();
	return (
		<>
			<InternalHeader />
			<main className="pt-16 h-[calc(100vh-64px)]">
				<SpaceSetup onDone={(sid) => navigate(`/editor/${sid}`)} />
			</main>
		</>
	);
}

function EditorRoute() {
	const { spaceId = "" } = useParams();
	const navigate = useNavigate();
	return (
		<>
			<InternalHeader />
			<main className="pt-16 h-[calc(100vh-64px)]">
				<EditorView
					spaceId={spaceId}
					onNext={() => navigate(`/annotate/${spaceId}`)}
				/>
			</main>
		</>
	);
}

function AnnotateRoute() {
	const { spaceId = "" } = useParams();
	const navigate = useNavigate();
	return (
		<>
			<InternalHeader />
			<main className="pt-16 h-[calc(100vh-64px)]">
				<AnnotateMarkers
					spaceId={spaceId}
					onNext={() => navigate(`/review/${spaceId}`)}
				/>
			</main>
		</>
	);
}

function ReviewRoute() {
	const { spaceId = "" } = useParams();
	const navigate = useNavigate();
	return (
		<>
			<InternalHeader />
			<main className="pt-16 h-[calc(100vh-64px)]">
				<ReviewEditor
					spaceId={spaceId}
					onNext={() => navigate(`/map-placement/${spaceId}`)}
				/>
			</main>
		</>
	);
}

function MapPlacementRoute() {
	const { spaceId = "" } = useParams();
	const navigate = useNavigate();
	return (
		<>
			<InternalHeader />
			<main className="pt-16 h-[calc(100vh-64px)]">
				<MapPlacement
					spaceId={spaceId}
					onNext={() => navigate(`/booking/${spaceId}`)}
				/>
			</main>
		</>
	);
}

function BookingRoute() {
	const { spaceId } = useParams();
	return (
		<>
			<InternalHeader />
			<main className="pt-16 h-[calc(100vh-64px)]">
				<BookingView spaceId={spaceId} />
			</main>
		</>
	);
}

export default function App() {
	// Убираем автоматический редирект на setup
	return (
		<div className="h-screen w-full overflow-hidden bg-white">
			<Routes>
				<Route path="/" element={<LandingPage />} />
				<Route path="/setup" element={<SetupRoute />} />
				<Route path="/editor/:spaceId" element={<EditorRoute />} />
				<Route path="/annotate/:spaceId" element={<AnnotateRoute />} />
				<Route path="/review/:spaceId" element={<ReviewRoute />} />
				<Route
					path="/map-placement/:spaceId"
					element={<MapPlacementRoute />}
				/>
				<Route path="/booking/:spaceId?" element={<BookingRoute />} />
				<Route path="*" element={<LandingPage />} />
			</Routes>
		</div>
	);
}
