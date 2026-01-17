import React, { useEffect, useRef, useState } from "react";

const categories = [
    {
        id: "1",
        title: "Laptop",
        items: [
            { id: 1, name: "Gaming Laptops", img: "./src/assets/categories/laptop/gaming-laptop.png" },
            { id: 2, name: "Intel Laptops", img: "./src/assets/categories/laptop/intel-laptop.png" },
            { id: 3, name: "Ryzen Laptops", img: "./src/assets/categories/laptop/ryzen-laptop.png" },
            { id: 4, name: "Student Laptops", img: "./src/assets/categories/laptop/students-laptop.png" },
            { id: 5, name: "Ultra-thin Laptops", img: "./src/assets/categories/laptop/ultra-thin-laptop.png" }, 
            { id: 6, name: "Creator Serires", img: "./src/assets/categories/laptop/creation-laptop.png" },
            { id: 7, name: "Basic Use Laptops", img: "./src/assets/categories/laptop/basic-use-laptop.png" },
            { id: 8, name: "2-in-1 Laptops", img: "./src/assets/categories/laptop/2-in-1-laptop.png" }
        ],
    },
    {
        id: "2",
        title: "Desktop",
        items: [
            { id: 1, name: "Desktops", img: "./src/assets/categories/desktop/Desktop.png" },
            { id: 2, name: "Full HD Monitor", img: "./src/assets/categories/desktop/fullHD.png" }, 
            { id: 3, name: "All in One", img: "./src/assets/categories/desktop/AllinOne.png" },
        ],
    },
    {
        id: "3",
        title: "Server",
        items: [
            { id: 1, name: "Server", img: "./src/assets/categories/server/server.png" },
        ],
    },
    {
        id: "4",
        title: "Workstation",
        items: [
            { id: 1, name: "Workstation", img: "./src/assets/categories/work_station/workstation.png" },
        ],
    },
    {
        id: "5",
        title: "Printers Scanner",
        items: [
            { id: 1, name: "Inkjet Printers", img: "./src/assets/categories/printer/inject.png" },
            { id: 2, name: "Laser Printers", img: "./src/assets/categories/printer/laser.png" },
            { id: 3, name: "All in One Printers", img: "./src/assets/categories/printer/allinone.png" },  
            { id: 4, name: "Ink Tank Printers", img: "./src/assets/categories/printer/inktank.png" },
            { id: 5, name: "Ink, Toner & Cartridges", img: "./src/assets/categories/printer/ink-toner-cart.png" },
        ],
    },
    {
        id: "6",
        title: "Monitor",
        items: [
            { id: 1, name: "All Computer Monitors", img: "./src/assets/categories/desktop/Desktop.png" }, 
            { id: 2, name: "Gaming Monitors", img: "./src/assets/categories/desktop/gaming.png" },   
            { id: 3, name: "LED Monitors", img: "./src/assets/categories/desktop/fullHD.png" },
            { id: 4, name: "Curved Monitors", img: "./src/assets/categories/desktop/AllinOne.png" },
        ],
    },
    {
        id: "7",
        title: "UPS",
        items: [
            { id: 1, name: "Standby UPS ", img: "./src/assets/categories/ups/standbyups.png" },
            { id: 2, name: "Line-Interactive UPS", img: "./src/assets/categories/ups/UPS-PNG-Image-HD.png" },
        ],
    },
    {
        id: "8",
        title: "Storage Solutions",
        items: [
            { id: 1, name: "External Solid State Drive", img: "./src/assets/categories/storage/extSSD.png" },
            { id: 2, name: "SDD", img: "./src/assets/categories/storage/SSD.png" },
            { id: 3, name: "Pen Drive", img: "./src/assets/categories/storage/pendrive.png" },         
            { id: 4, name: "OTG Pen Drives", img: "./src/assets/categories/storage/OTG.png" },
            { id: 5, name: "Memory Cards", img: "./src/assets/categories/storage/memorycard.png" },
        ],
    },
    {
        id: "9",
        title: "Antivirus Software",
        items: [
            { id: 1, name: "Avast", img: "./src/assets/categories/anitvirus/avast.png" },
            { id: 2, name: "McAfee", img: "./src/assets/categories/anitvirus/macfee.png" }, 
            { id: 3, name: "Norton", img: "./src/assets/categories/anitvirus/norton.png" },
            { id: 4, name: "Quick Heal", img: "./src/assets/categories/anitvirus/avg.png" },
            { id: 5, name: "Avira", img: "./src/assets/categories/anitvirus/avira.png" },
        ],
    },
    {
        id: "10",
        title: "Security System",
        items: [
            { id: 1, name: "Security cameras", img: "./src/assets/categories/smallKitchenAppliances/cctv.png" },
            { id: 2, name: "Video doorbells", img: "./src/assets/categories/smallKitchenAppliances/videoDoorbell.png" }, 
            { id: 3, name: "Smart locks", img: "./src/assets/categories/smallKitchenAppliances/smartLock.png" },
        ],
    },
    {
        id: "11",
        title: "Accounting Software",
        items: [
            { id: 2, name: "Xero", img: "./src/assets/categories/accSoft/xero.png" },  
            { id: 3, name: "FreshBooks", img: "./src/assets/categories/accSoft/freshbook.png" },
            { id: 4, name: "Wave", img: "./src/assets/categories/accSoft/wave.png" },
            { id: 6, name: "QuickBooks Online", img: "./src/assets/categories/accSoft/quick.png" },

        ],
    },
    {
        id: "12",
        title: "Conference System",
        items: [
            { id: 1, name: "Conference System", img: "./src/assets/categories/conference_system/conference-system.png" },

        ],
    },
    {
        id: "13",
        title: "POS Solutions",
        items: [
            { id: 1, name: "POS Solutions", img: "./src/assets/categories/POS_solution/pos.png" },
        ],
    },
    {
        id: "14",
        title: "Smart Interacitv Panels",
        items: [
            { id: 1, name: "BenQ", img: "./src/assets/categories/smart_Panels/benq.png" },
            { id: 2, name: "ViewSonic", img: "./src/assets/categories/smart_Panels/viewsonic.png" },
            { id: 3, name: "LG", img: "./src/assets/categories/smart_Panels/lg.png" },   
        ],
    },
    {
        id: "15",
        title: "Projector / Biometric",
        items: [
            { id: 1, name: "Projector", img: "./src/assets/categories/projector/pro.png" },
            { id: 2, name: "Smart Projector", img: "./src/assets/categories/projector/smartpro.png" },  
            { id: 3, name: "Home Projector", img: "./src/assets/categories/projector/home.png" },

        ],
    },
    {
        id: "16",
        title: "CCTV Cameras",
        items: [
            { id: 1, name: "Hikvision", img: "./src/assets/categories/cctvCamera/hik.png" },
            { id: 2, name: "CP Plus", img: "./src/assets/categories/cctvCamera/cp-plus.png" },
            { id: 3, name: "Dahua", img: "./src/assets/categories/cctvCamera/dahua.png" },
            { id: 4, name: "Bosch", img: "./src/assets/categories/cctvCamera/bosch.png" },
            { id: 5, name: "TP-Link", img: "./src/assets/categories/cctvCamera/tp-link.png" },
        ],
    },
    {
        id: "17",
        title: "LED Tv's",
        items: [
            { id: 1, name: "32 Inch TVs", img: "./src/assets/categories/TV/32inch.png" },
            { id: 2, name: "43 Inch TVs", img: "./src/assets/categories/TV/43inch.png" },
            { id: 3, name: "55 Inch TVs", img: "./src/assets/categories/TV/55inch.png" },
            { id: 4, name: "65 Inch & Above", img: "./src/assets/categories/TV/android-65.png" },
            { id: 6, name: "4K Ultra HD ", img: "./src/assets/categories/TV/4k.png" },
            { id: 5, name: "Android TVs ", img: "./src/assets/categories/TV/android-65.png" },   //done
            { id: 7, name: "OLED / QLED / Mini LED", img: "./src/assets/categories/TV/OQled.png" },
        ],
    },
    {
        id: "18",
        title: "Air Conditioner",
        items: [
            { id: 1, name: "Inverter ACs", img: "./src/assets/categories/AC/all-ac.png" },
            { id: 2, name: "Split ACs", img: "./src/assets/categories/AC/split-ac.png" }, //done
            { id: 3, name: "Window ACs", img: "./src/assets/categories/AC/window-ac.png" },
            { id: 4, name: "1 Ton ACs", img: "./src/assets/categories/AC/1-ton-ac.png" },
            { id: 5, name: "1.5 Ton ACs", img: "./src/assets/categories/AC/1.5-ton-ac.png" },
            { id: 6, name: "5 Star ACs", img: "./src/assets/categories/AC/5-star-ac.png" },
            { id: 7, name: "Smart AC", img: "./src/assets/categories/AC/smart-ac.png" },
        ],
    },
    {
        id: "19",
        title: "Refrigerator",
        items: [
            { id: 1, name: "Single Door Refrigerators", img: "./src/assets/categories/Refrigerators/singleDoor.png" },
            { id: 2, name: "Double Door Refrigerators", img: "./src/assets/categories/Refrigerators/doubleDoorRef.png" },
            { id: 3, name: "Side-by-side Refrigerators", img: "./src/assets/categories/Refrigerators/sidebyside.png" }, // done
            { id: 4, name: "Convertible Refrigerators", img: "./src/assets/categories/Refrigerators/convertiable.png" },
            { id: 5, name: "Bottom Freezer", img: "./src/assets/categories/Refrigerators/bottomFreezer.png" },
            { id: 6, name: "French Door Refrigerators", img: "./src/assets/categories/Refrigerators/frenchDoor.png" },
        ],
    },
    {
        id: "20",
        title: "Washing Machine",
        items: [
            { id: 1, name: "Front Load Washing Machines", img: "./src/assets/categories/washing-machine/FrontLoad.png" },
            { id: 2, name: "Top Load Washing Machines", img: "./src/assets/categories/washing-machine/TopLoad.png" },
            { id: 3, name: "Semi Automatic Washing", img: "./src/assets/categories/washing-machine/fullyAuto.png" },
            { id: 4, name: "Fully Automatic Washing", img: "./src/assets/categories/washing-machine/semiAuto.png" }, // done
            { id: 5, name: "Clothes Dryers", img: "./src/assets/categories/washing-machine/clothesDryers.png" },
            { id: 6, name: "Washer Dryer Combo", img: "./src/assets/categories/washing-machine/washerDryerCombo.png" },
        ],
    },
    {
        id: "21",
        title: "Small kitchen Appliances",
        items: [
            { id: 1, name: "Smart Cameras", img: "./src/assets/categories/smallKitchenAppliances/cctv.png" },
            { id: 2, name: "Smart Plugs", img: "./src/assets/categories/smallKitchenAppliances/plus.png" },
            { id: 3, name: "Smart Lights", img: "./src/assets/categories/smallKitchenAppliances/light.png" },
            { id: 4, name: "Smart Sensors", img: "./src/assets/categories/smallKitchenAppliances/sensors.png" }, //done
            { id: 5, name: "Smart TVs", img: "./src/assets/categories/smallKitchenAppliances/smartTv.png" },
            { id: 6, name: "Smart Speakers", img: "./src/assets/categories/smallKitchenAppliances/speaker.png" },
        ],
    },

];

export default function CategoryPage() {
    const [active, setActive] = useState("mobiles");
    const sectionRefs = useRef({});
    const containerRef = useRef(null);
    const isClicking = useRef(false);

    const scrollToCategory = (id) => {
        const section = sectionRefs.current[id];
        if (section) {
            isClicking.current = true; // disable scrollspy temporarily
            section.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
            setActive(id);
            setTimeout(() => {
                isClicking.current = false;
            }, 700);
        }
    };

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleScroll = () => {
            if (isClicking.current) return;

            const sections = Object.entries(sectionRefs.current);
            const scrollPos = container.scrollTop;
            const containerHeight = container.clientHeight;

            // Find which section is centered or nearest to top
            let current = active;
            for (const [id, el] of sections) {
                if (el) {
                    const offset = el.offsetTop - scrollPos;
                    if (offset < containerHeight / 1.5) {
                        current = id;
                    }
                }
            }

            if (current !== active) setActive(current);
        };

        container.addEventListener("scroll", handleScroll);
        return () => container.removeEventListener("scroll", handleScroll);
    }, [active]);

    return (
        <div className="bg-gray-50 min-h-screen py-10 px-2 md:px-12">
            <div className="max-w-[1800px] mx-auto grid md:grid-cols-4 gap-6">
                {/* Sidebar */}
                {/* Sidebar */}
                <aside
                    className="bg-white border rounded-xl shadow-sm p-4 h-auto md:h-[75vh] sticky md:top-20 overflow-x-auto md:overflow-y-auto flex md:flex-col gap-2 w-full md:w-auto"
                >
                    <h2 className="font-semibold text-gray-700 mb-3 text-lg hidden md:block">
                        Categories
                    </h2>

                    <ul
                        className="flex md:flex-col gap-2 min-w-max md:min-w-0"
                    >
                        {categories.map((cat) => (
                            <li
                                key={cat.id}
                                onClick={() => scrollToCategory(cat.id)}
                                className={`whitespace-nowrap cursor-pointer px-4 py-2 rounded-md transition-all ${active === cat.id
                                    ? "bg-gray-800 text-white font-medium"
                                    : "hover:bg-gray-100 text-gray-700"
                                    }`}
                            >
                                {cat.title}
                            </li>
                        ))}
                    </ul>
                </aside>


                {/* Scrollable product section */}
                <div
                    ref={containerRef}
                    className="md:col-span-3 bg-white border rounded-xl shadow-sm h-[75vh] overflow-y-auto scroll-smooth px-5 py-6 space-y-12"
                >
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            id={cat.id}
                            ref={(el) => (sectionRefs.current[cat.id] = el)}
                        >
                            <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
                                {cat.title}
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                {cat.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="bg-gray-50 border rounded-lg p-4 flex flex-col items-center justify-center hover:shadow-md hover:border-blue-500 transition-all cursor-pointer"
                                    >
                                        <img
                                            src={item.img}
                                            alt={item.name}
                                            className="w-20 h-20 object-contain mb-3"
                                        />
                                        <p className="text-gray-700 text-sm font-medium text-center">
                                            {item.name}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
