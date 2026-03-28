import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { MapHotspot, TradeRoute } from '../types';

interface WorldMapProps {
  hotspots?: MapHotspot[];
  onHotspotClick?: (hotspot: MapHotspot) => void;
  selectedHotspotName?: string | null;
  showTradeRoutes?: boolean;
  showImpactLines?: boolean;
}

export const WorldMap = ({ 
  hotspots = [], 
  onHotspotClick,
  selectedHotspotName,
  showTradeRoutes = true,
  showImpactLines = true
}: WorldMapProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const gRef = useRef<SVGGElement>(null);
  const zoomRef = useRef<any>(null);
  const [data, setData] = useState<any>(null);
  const [tooltip, setTooltip] = useState<{ x: number, y: number, content: string, visible: boolean }>({ x: 0, y: 0, content: '', visible: false });
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedRegion, setSelectedRegion] = useState<any>(null);
  const [hoveredRegion, setHoveredRegion] = useState<any>(null);

  const getRegionImpact = (name: string) => {
    const impacts: Record<string, string> = {
      "China": "High economic disruption, supply chain delays.",
      "United States": "Market volatility, trade policy shifts.",
      "Russia": "Energy supply risks, geopolitical tension.",
      "Egypt": "Suez Canal blockage risk, maritime delays.",
      "Saudi Arabia": "Oil price fluctuations, regional stability.",
      "India": "Emerging market growth, logistics expansion.",
      "Brazil": "Commodity price impact, agricultural exports.",
      "Australia": "Mining and raw material supply chain impact.",
      "Germany": "Industrial production slowdown, European trade risk."
    };
    return impacts[name] || "Moderate trade route disruption risk.";
  };

  const getDetailedAnalysis = (name: string) => {
    return [
      { label: "Economic Impact", value: "High", trend: "up" },
      { label: "Trade Route Risk", value: "Moderate", trend: "stable" },
      { label: "Supply Chain Delay", value: "+12h", trend: "up" },
      { label: "Geopolitical Tension", value: "Elevated", trend: "up" }
    ];
  };

  const handleZoomIn = () => {
    if (svgRef.current && zoomRef.current) {
      d3.select(svgRef.current).transition().duration(300).call(zoomRef.current.scaleBy, 1.5);
    }
  };

  const handleZoomOut = () => {
    if (svgRef.current && zoomRef.current) {
      d3.select(svgRef.current).transition().duration(300).call(zoomRef.current.scaleBy, 0.75);
    }
  };

  // Define major trade routes
  const tradeRoutes: TradeRoute[] = [
    {
      name: "طريق الحرير البحري (شرق آسيا - دبي)",
      path: [[121.5, 31.2], [114.1, 22.3], [103.8, 1.3], [80.2, 6.9], [55.3, 25.2]],
      impactLevel: 'Normal',
      economicImpact: "شريان رئيسي يربط المصانع الآسيوية بأسواق الشرق الأوسط، يساهم بنسبة 40% من واردات دبي."
    },
    {
      name: "طريق قناة السويس (أوروبا - دبي)",
      path: [[-0.1, 51.5], [2.3, 48.8], [12.5, 41.9], [32.3, 31.2], [32.5, 29.9], [42.5, 19.0], [55.3, 25.2]],
      impactLevel: 'High',
      economicImpact: "تأثر سلاسل التوريد الأوروبية نتيجة اضطرابات الملاحة، مما يزيد من تكاليف الشحن بنسبة 25%."
    },
    {
      name: "طريق مضيق هرمز (الخليج العربي)",
      path: [[48.5, 29.3], [50.1, 26.3], [55.3, 25.2], [56.4, 26.6], [58.5, 23.6]],
      impactLevel: 'Critical',
      economicImpact: "ممر استراتيجي للطاقة؛ أي اضطراب يؤدي لقفزة فورية في أسعار الوقود وتوقف إمدادات النفط العالمية."
    },
    {
      name: "طريق رأس الرجاء الصالح (أفريقيا - دبي)",
      path: [[-0.1, 51.5], [-15.0, 15.0], [18.4, -33.9], [55.3, 25.2]],
      impactLevel: 'Moderate',
      economicImpact: "المسار البديل الأطول؛ يزيد من زمن الرحلة بـ 10-14 يوماً، مما يرفع تكاليف التشغيل اللوجستي."
    }
  ];

  useEffect(() => {
    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then((worldData: any) => {
      setData(worldData);
    });
  }, []);

  useEffect(() => {
    if (!data || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    svg.selectAll("*").remove();

    // Create a group for the map and routes
    const g = svg.append("g");
    // @ts-ignore
    gRef.current = g.node();

    // Zoom behavior
    const zoom = d3.zoom()
      .scaleExtent([1, 8])
      .on("zoom", (event) => {
        g.attr("transform", event.transform);
        setZoomLevel(event.transform.k);
      });

    svg.call(zoom as any);
    zoomRef.current = zoom;

    const projection = d3.geoMercator()
      .scale(width / 6.3)
      .translate([width / 2, height / 1.5]);

    const path = d3.geoPath().projection(projection);

    const countries = topojson.feature(data, data.objects.countries) as any;

    // Draw countries
    g.append("g")
      .selectAll("path")
      .data(countries.features)
      .enter()
      .append("path")
      .attr("d", path)
      .attr("fill", (d: any) => {
        const name = d.properties.name;
        if (name === "United Arab Emirates") return "#d4af37";
        if (["China", "Russia", "Egypt"].includes(name)) return "rgba(239, 68, 68, 0.3)";
        return "rgba(255, 255, 255, 0.05)";
      })
      .attr("stroke", "rgba(255, 255, 255, 0.1)")
      .attr("stroke-width", 0.5)
      .style("cursor", "pointer")
      .on("mouseover", function(event, d: any) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr("fill", "rgba(212, 175, 55, 0.3)")
          .attr("stroke", "rgba(212, 175, 55, 0.5)");
        
        setHoveredRegion(d.properties.name);
        setTooltip({
          x: event.pageX,
          y: event.pageY,
          content: `${d.properties.name} | الأثر الاقتصادي: ${getRegionImpact(d.properties.name)}`,
          visible: true
        });
      })
      .on("mouseout", function(event, d: any) {
        const name = d.properties.name;
        d3.select(this)
          .transition()
          .duration(200)
          .attr("fill", name === "United Arab Emirates" ? "#d4af37" : (["China", "Russia", "Egypt"].includes(name) ? "rgba(239, 68, 68, 0.3)" : "rgba(255, 255, 255, 0.05)"))
          .attr("stroke", "rgba(255, 255, 255, 0.1)");
        
        setHoveredRegion(null);
        setTooltip(prev => ({ ...prev, visible: false }));
      })
      .on("click", (event, d: any) => {
        setSelectedRegion(d.properties.name);
      });

    // Draw trade routes
    if (showTradeRoutes) {
      const routeG = g.append("g").attr("class", "trade-routes");
      
      tradeRoutes.forEach(route => {
        const lineData = route.path.map(p => projection(p as [number, number]));
        const lineGenerator = d3.line().curve(d3.curveBasis);
        
        const routePath = routeG.append("path")
          // @ts-ignore
          .attr("d", lineGenerator(lineData))
          .attr("fill", "none")
          .attr("stroke", route.impactLevel === 'Critical' ? '#ef4444' : (route.impactLevel === 'High' ? '#f59e0b' : '#3b82f6'))
          .attr("stroke-width", 1.5)
          .attr("stroke-dasharray", "4,4")
          .attr("opacity", 0.6)
          .style("cursor", "pointer")
          .on("mouseover", function(event) {
            d3.select(this).transition().duration(200).attr("stroke-width", 3).attr("opacity", 1);
            setTooltip({
              x: event.pageX,
              y: event.pageY,
              content: `${route.name} | مستوى الخطر: ${route.impactLevel} | الأثر: ${route.economicImpact}`,
              visible: true
            });
          })
          .on("mouseout", function() {
            d3.select(this).transition().duration(200).attr("stroke-width", 1.5).attr("opacity", 0.6);
            setTooltip(prev => ({ ...prev, visible: false }));
          });

        // Add animation to the route
        const totalLength = (routePath.node() as SVGPathElement).getTotalLength();
        routePath
          .attr("stroke-dasharray", totalLength + " " + totalLength)
          .attr("stroke-dashoffset", totalLength)
          .transition()
          .duration(3000)
          .ease(d3.easeLinear)
          .attr("stroke-dashoffset", 0)
          .on("end", function repeat() {
            d3.select(this)
              .attr("stroke-dashoffset", totalLength)
              .transition()
              .duration(3000)
              .ease(d3.easeLinear)
              .attr("stroke-dashoffset", 0)
              .on("end", repeat);
          });
      });
    }

    // Draw hotspots
    const hotspotsG = g.append("g").attr("class", "hotspots");
    const dubaiCoords: [number, number] = [55.27, 25.20];
    const dubaiProj = projection(dubaiCoords);

    hotspots.forEach((d: any) => {
      const hotspotProj = projection(d.coords);
      if (!hotspotProj || !dubaiProj) return;

      // Draw impact line if it's not Dubai itself
      if (showImpactLines && d.name !== "دبي" && d.name !== "Dubai") {
        const lineData = [hotspotProj, dubaiProj];
        const lineGenerator = d3.line().curve(d3.curveBasis);
        
        g.append("path")
          // @ts-ignore
          .attr("d", lineGenerator(lineData))
          .attr("fill", "none")
          .attr("stroke", d.color)
          .attr("stroke-width", 0.5)
          .attr("stroke-dasharray", "2,2")
          .attr("opacity", 0.3)
          .attr("class", "impact-line");
      }
    });

    // Draw the hotspot circle
    hotspotsG.selectAll(".hotspot-circle")
      .data(hotspots)
      .enter()
      .append("circle")
      .attr("class", "hotspot-circle")
      .attr("cx", (d: any) => projection(d.coords)[0])
      .attr("cy", (d: any) => projection(d.coords)[1])
      .attr("r", (d: any) => {
        const isSelected = d.name === selectedHotspotName;
        const baseSize = d.name === "دبي" || d.name === "Dubai" ? 6 : 4;
        return isSelected ? baseSize * 1.5 : baseSize;
      })
      .attr("fill", (d: any) => d.color)
      .attr("stroke", (d: any) => d.name === selectedHotspotName ? "white" : "rgba(255, 255, 255, 0.5)")
      .attr("stroke-width", (d: any) => d.name === selectedHotspotName ? 2 : 1)
      .style("cursor", "pointer")
      .on("mouseover", function(event, hotspot: any) {
        d3.select(this).transition().duration(200).attr("r", 8);
        setTooltip({
          x: event.pageX,
          y: event.pageY,
          content: `${hotspot.name} | مستوى الخطر: ${hotspot.riskLevel || 'N/A'} | الوصف: ${hotspot.description || ''}`,
          visible: true
        });
      })
      .on("mouseout", function(event, d: any) {
        const isSelected = d.name === selectedHotspotName;
        const baseSize = d.name === "دبي" || d.name === "Dubai" ? 6 : 4;
        d3.select(this).transition().duration(200).attr("r", isSelected ? baseSize * 1.5 : baseSize);
        setTooltip(prev => ({ ...prev, visible: false }));
      })
      .on("click", (event, hotspot: any) => {
        if (onHotspotClick) onHotspotClick(hotspot);
      });

    // Add pulse effect to hotspots
    g.selectAll(".hotspot-pulse")
      .data(hotspots)
      .enter()
      .append("circle")
      .attr("class", "hotspot-pulse")
      .attr("cx", (d: any) => projection(d.coords)[0])
      .attr("cy", (d: any) => projection(d.coords)[1])
      .attr("r", (d: any) => {
        const isSelected = d.name === selectedHotspotName;
        return isSelected ? 12 : (d.name === "دبي" || d.name === "Dubai" ? 6 : 4);
      })
      .attr("fill", "none")
      .attr("stroke", (d: any) => d.color)
      .attr("stroke-width", (d: any) => d.name === selectedHotspotName ? 2 : 1)
      .each(function(d: any) {
        const isSelected = d.name === selectedHotspotName;
        const duration = isSelected ? 1500 : 2000;
        const maxRadius = isSelected ? 30 : 20;
        
        d3.select(this)
          .transition()
          .duration(duration)
          .ease(d3.easeLinear)
          .attr("r", maxRadius)
          .attr("opacity", 0)
          .on("end", function repeat() {
            d3.select(this)
              .attr("r", isSelected ? 12 : 4)
              .attr("opacity", 1)
              .transition()
              .duration(duration)
              .ease(d3.easeLinear)
              .attr("r", maxRadius)
              .attr("opacity", 0)
              .on("end", repeat);
          });
      });

  }, [data, hotspots, showTradeRoutes, showImpactLines]);

  return (
    <div className="relative w-full h-full">
      <svg ref={svgRef} className="w-full h-full" />
      
      {/* Zoom Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button 
          onClick={handleZoomIn}
          className="w-10 h-10 glass-panel flex items-center justify-center text-white hover:bg-white/20 transition-all border border-white/10"
        >
          +
        </button>
        <button 
          onClick={handleZoomOut}
          className="w-10 h-10 glass-panel flex items-center justify-center text-white hover:bg-white/20 transition-all border border-white/10"
        >
          -
        </button>
      </div>

      {/* Legend */}
      <div className="absolute top-4 left-4 glass-panel p-4 border-white/10">
        <h4 className="text-[10px] font-black text-dubai-gold uppercase tracking-widest mb-3">مفتاح الخارطة</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-[9px] text-white font-bold">مخاطر عالية</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-[9px] text-white font-bold">مسارات تجارية</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-dubai-gold" />
            <span className="text-[9px] text-white font-bold">مركز دبي</span>
          </div>
        </div>
      </div>

      {/* Region Info Panel */}
      <AnimatePresence>
        {selectedRegion && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute top-4 right-4 w-64 glass-panel p-6 border-dubai-gold/30 shadow-2xl"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-black text-white">{selectedRegion}</h3>
              <button onClick={() => setSelectedRegion(null)} className="text-gray-500 hover:text-white">×</button>
            </div>
            <p className="text-[10px] text-dubai-gold font-bold mb-4 leading-relaxed">
              {getRegionImpact(selectedRegion)}
            </p>
            <div className="space-y-3">
              {getDetailedAnalysis(selectedRegion).map((item, i) => (
                <div key={i} className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="text-[9px] text-gray-500 font-black uppercase">{item.label}</span>
                  <span className={`text-[10px] font-black ${item.trend === 'up' ? 'text-red-400' : 'text-green-400'}`}>{item.value}</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 bg-dubai-gold/20 text-dubai-gold border border-dubai-gold/30 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-dubai-gold hover:text-dubai-navy transition-all">
              عرض التقرير الكامل
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Tooltip */}
      {tooltip.visible && (
        <div 
          className="fixed z-50 pointer-events-none glass-panel px-4 py-2 border-white/20 text-[10px] font-black text-white shadow-2xl max-w-xs backdrop-blur-xl"
          style={{ left: tooltip.x + 15, top: tooltip.y - 40 }}
        >
          <div className="flex flex-col gap-1">
            {tooltip.content.split('|').map((line, i) => (
              <span key={i} className={i === 0 ? "text-dubai-gold" : "text-gray-300"}>
                {line.trim()}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
