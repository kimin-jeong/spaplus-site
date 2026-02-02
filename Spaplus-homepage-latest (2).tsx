import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";

// 네이버 예약 링크
const NAVER_RESERVATION_ILS = `https://pcmap.place.naver.com/place/1674815899/booking?bk_query=%EC%84%B8%EC%8B%A0%EC%83%B5%20%EC%8A%A4%ED%8C%8C%ED%94%8C%EB%9F%AC%EC%8A%A4&entry=pll&from=nx&fromNxList=true&from=map&fromPanelNum=2&timestamp=202602020319&locale=ko&svcName=map_pcv5&searchText=%EC%84%B8%EC%8B%A0%EC%83%B5%20%EC%8A%A4%ED%8C%8C%ED%94%8C%EB%9F%AC%EC%8A%A4`;

const NAVER_RESERVATION_UNJ = `https://pcmap.place.naver.com/place/1096451579/booking?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202602020320&locale=ko&svcName=map_pcv5`;

// 지도 링크
const NAVER_MAP_ILS = `https://map.naver.com/p/search/%EC%8A%A4%ED%8C%8C%ED%94%8C%EB%9F%AC%EC%8A%A4/place/1674815899?c=15.00,0,0,3,dh&placePath=/home?bk_query=%EC%8A%A4%ED%8C%8C%ED%94%8C%EB%9F%AC%EC%8A%A4&entry=bmp&from=map&fromPanelNum=2&timestamp=202602022135&locale=ko&svcName=map_pcv5&searchText=%EC%8A%A4%ED%8C%8C%ED%94%8C%EB%9F%AC%EC%8A%A4`;
const NAVER_MAP_UNJ = `https://map.naver.com/p/entry/place/1096451579?c=15.00,0,0,3,dh&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202602022134&locale=ko&svcName=map_pcv5`;

export default function SpaPlusHomepage() {
  return (
    <div
      className="bg-[#f8f6f2] text-gray-800"
      style={{ fontFamily: "'Pretendard', 'Noto Sans KR', sans-serif" }}
    >
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="leading-tight mb-6"
        >
          <span
            style={{ fontFamily: "'Playfair Display', 'Noto Serif KR', serif", color: "#1e3a8a" }}
            className="block text-5xl md:text-7xl font-bold tracking-wide"
          >
            나에게 주는 선물
          </span>

          <span
            style={{ fontFamily: "'Playfair Display', 'Noto Serif KR', serif", color: "#38bdf8" }}
            className="block text-3xl md:text-5xl font-bold mt-8"
          >
            나만의 공간에서 나만을 위한 바디 케어
          </span>
        </motion.h1>

        <p className="max-w-2xl text-2xl md:text-3xl font-light mt-12 mb-8">
          여성 전용 1인 세신샵 스파플러스
          <br />
          <span className="block mt-3">일산점 · 운정점</span>
        </p>
      </section>

      <section className="py-24 px-6 max-w-5xl mx-auto">
        <h2
          style={{ fontFamily: "'Playfair Display', 'Noto Serif KR', serif", fontStyle: "italic", color: "#1e3a8a" }}
          className="text-3xl md:text-4xl font-semibold mb-8"
        >
          Why SpaPlus...
        </h2>

        <p className="text-xl md:text-2xl leading-relaxed font-light tracking-wide">
          그동안 스파플러스 일산점과 운정점을 방문해 주신 고객들의 반응은 한결같습니다.
          <br /><br />
          친절하다, 시설이 깨끗하다, 조용하다, 세신사 실력이 좋다...
          <br /><br />
          스파플러스에서는 매일 수질 점검과 위생 관리를 철저히 시행하고,
          숙련된 세신 전문 노하우를 바탕으로 보다 섬세하고 품격 있는 바디 케어를 제공합니다.
        </p>
      </section>

      <section className="py-24 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-medium mb-12 text-center">
          지점 안내 및 예약
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white p-10 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold mb-4 text-[#1e3a8a]">
              스파플러스 일산점
            </h3>

            <p className="font-light mb-4">
              📍 경기 고양시 일산동구 장백로 194, 4층 404호 (장항동, 위너스21)
            </p>

            <p className="text-sm text-gray-500 mb-4">
              운영시간: 07:00 ~ 22:00
            </p>

            <Button asChild className="w-full mb-3 bg-transparent border border-[#3b82f6] text-[#3b82f6] hover:bg-[#93c5fd] hover:text-white transition-all duration-300">
              <a href={NAVER_MAP_ILS} target="_blank" rel="noopener noreferrer">
                지도 보기
              </a>
            </Button>

            <Button asChild className="w-full bg-[#3b82f6] text-white hover:bg-[#1e3a8a] transition-colors duration-300">
              <a href={NAVER_RESERVATION_ILS} target="_blank" rel="noopener noreferrer">
                일산점 예약하기
              </a>
            </Button>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-md">
            <h3 className="text-2xl font-bold mb-4 text-[#1e3a8a]">
              스파플러스 운정점
            </h3>

            <p className="font-light mb-4">
              📍 경기 파주시 청암로17번길 45, 3층 301호 (목동동, 명품프라자2)
            </p>

            <p className="text-sm text-gray-500 mb-4">
              운영시간: 07:00 ~ 22:00
            </p>

            <Button asChild className="w-full mb-3 bg-transparent border border-[#3b82f6] text-[#3b82f6] hover:bg-[#93c5fd] hover:text-white transition-all duration-300">
              <a href={NAVER_MAP_UNJ} target="_blank" rel="noopener noreferrer">
                지도 보기
              </a>
            </Button>

            <Button asChild className="w-full bg-[#3b82f6] text-white hover:bg-[#1e3a8a] transition-colors duration-300">
              <a href={NAVER_RESERVATION_UNJ} target="_blank" rel="noopener noreferrer">
                운정점 예약하기
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-white text-center">
        <h2 className="text-3xl md:text-4xl font-light mb-4">
          스파플러스는 예약제로 운영됩니다.
        </h2>

        <p className="text-xl md:text-2xl mt-2">
          (당일 전화 예약 가능)
        </p>

        <div className="mt-12 text-base md:text-xl space-y-6">
          <div className="flex items-center justify-center gap-2 hover:text-[#1e3a8a] hover:font-semibold hover:scale-105 transition-all duration-200">
            <Phone className="w-5 h-5 text-red-500 fill-red-500" />
            <a href="tel:01021261782" className="no-underline">
              일산점 : 010-2126-1782
            </a>
          </div>

          <div className="flex items-center justify-center gap-2 hover:text-[#1e3a8a] hover:font-semibold hover:scale-105 transition-all duration-200">
            <Phone className="w-5 h-5 text-red-500 fill-red-500" />
            <a href="tel:01065921782" className="no-underline">
              운정점 : 010-6592-1782
            </a>
          </div>
        </div>

        <p className="font-light mt-16 text-xl md:text-2xl">
          방문하실 지점을 선택 후 예약 또는 문의 전화주세요.
        </p>
      </section>

      <footer className="py-10 text-center text-sm font-light">
        © {new Date().getFullYear()} SpaPlus. All rights reserved.
      </footer>
    </div>
  );
}
