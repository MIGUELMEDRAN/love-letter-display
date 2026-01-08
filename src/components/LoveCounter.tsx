import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Calendar, Clock } from "lucide-react";

const LoveCounter = () => {
  const [timeElapsed, setTimeElapsed] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const startDate = new Date("2023-03-08T19:10:00");

    const calculateTime = () => {
      const now = new Date();
      const diff = now.getTime() - startDate.getTime();

      const seconds = Math.floor(diff / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);
      const days = Math.floor(hours / 24);

      // Calculate years, months, days more accurately
      let years = now.getFullYear() - startDate.getFullYear();
      let months = now.getMonth() - startDate.getMonth();
      let remainingDays = now.getDate() - startDate.getDate();

      if (remainingDays < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        remainingDays += prevMonth.getDate();
      }

      if (months < 0) {
        years--;
        months += 12;
      }

      setTimeElapsed({
        years,
        months,
        days: remainingDays,
        hours: hours % 24,
        minutes: minutes % 60,
        seconds: seconds % 60,
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const counterItems = [
    { value: timeElapsed.years, label: "Años", icon: Heart },
    { value: timeElapsed.months, label: "Meses", icon: Calendar },
    { value: timeElapsed.days, label: "Días", icon: Clock },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="flex flex-wrap justify-center gap-4 md:gap-8"
    >
      {counterItems.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
          className="relative"
        >
          <div className="card-romantic px-6 py-4 md:px-8 md:py-5 text-center min-w-[100px] md:min-w-[120px]">
            <item.icon className="w-4 h-4 text-primary mx-auto mb-2" />
            <motion.span
              key={item.value}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="block font-playfair text-3xl md:text-4xl text-foreground font-bold"
            >
              {item.value}
            </motion.span>
            <span className="text-muted-foreground text-sm font-poppins mt-1 block">
              {item.label}
            </span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default LoveCounter;
