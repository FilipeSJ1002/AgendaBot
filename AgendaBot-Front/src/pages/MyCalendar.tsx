import React, { useEffect, useRef, useState } from 'react';
import 'moment/locale/pt-br';
import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useColorModeValue,
  HStack,
  Image,
  useColorMode,
} from '@chakra-ui/react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  CalendarIcon,
  ChevronDownIcon,
} from '@chakra-ui/icons';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import axios from 'axios';

moment.locale('pt-br', {
  months: 'Janeiro_Fevereiro_Março_Abril_Maio_Junho_Julho_Agosto_Setembro_Outubro_Novembro_Dezembro'.split('_'),
  monthsShort: 'Jan_Fev_Mar_Abr_Mai_Jun_Jul_Ago_Set_Out_Nov_Dez'.split('_'),
  weekdays: 'Domingo_Segunda-feira_Terça-feira_Quarta-feira_Quinta-feira_Sexta-feira_Sábado'.split('_'),
  weekdaysShort: 'Dom_Seg_Ter_Qua_Qui_Sex_Sáb'.split('_'),
  weekdaysMin: 'Do_2ª_3ª_4ª_5ª_6ª_Sá'.split('_'),
  week: {
    dow: 0,
    doy: 4
  }
});

const localizer = momentLocalizer(moment);

const MyCalendar = () => {
  const calendarRef = useRef();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([]); // <-- necessário
  const { colorMode } = useColorMode();

  const handleToday = () => setCurrentDate(new Date());
  const handlePrev = () => setCurrentDate(moment(currentDate).subtract(1, 'month').toDate());
  const handleNext = () => setCurrentDate(moment(currentDate).add(1, 'month').toDate());

  const aqua = "#00BFA5";
  const aquaHover = "#009e8a";
  const aquaActive = "#00796B";
  const whiteOrDark = useColorModeValue('white', 'gray.800');
  const cardBg = useColorModeValue("white", "#2d3748");
  const textColor = useColorModeValue('gray.800', 'white');
  const todayColor = useColorModeValue('#eaf6ff', '#2a4365');
  const borderColor = useColorModeValue('#e0e0e0', '#4a5568');
  const offRangeBg = useColorModeValue('#f7fafc', '#1a202c');
  const offRangeText = useColorModeValue('#a0aec0', '#4a5568');

  const CustomToolbar = () => null;

  const messages = {
    allDay: 'Dia todo',
    previous: 'Anterior',
    next: 'Próximo',
    today: 'Hoje',
    month: 'Mês',
    week: 'Semana',
    day: 'Dia',
    agenda: 'Agenda',
    date: 'Data',
    time: 'Hora',
    event: 'Evento',
    noEventsInRange: 'Nenhum evento neste período.',
    showMore: (total: number) => `+${total} mais`,
  };

  const chatId = '7833073030'; // Fixo por enquanto

  // Carrega eventos do backend
  useEffect(() => {
    async function loadEvents(chatId: string): Promise<void> {
      try {
        const response = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/events/${chatId}`);

        // Transforma os eventos em formato aceito pelo react-big-calendar
        const formattedEvents = response.data.map((event: any) => ({
          title: event.message,
          start: new Date(event.date),
          end: new Date(event.date),
        }));

        setEvents(formattedEvents);
      } catch (error) {
        console.error("Erro ao carregar eventos:", error);
      }
    }

    loadEvents(chatId);
  }, []);

  return (
    <Box maxW="100%" p={0}>
      {/* Cabeçalho personalizado */}
      <Box position="relative" display="flex" alignItems="center" justifyContent="space-between" bg={whiteOrDark} px={6} py={3} boxShadow="md">
        <HStack spacing={2}>
          <IconButton aria-label="Anterior" icon={<ChevronLeftIcon />} onClick={handlePrev} variant="outline" color={aqua} borderColor={aqua} _hover={{ bg: aquaHover, color: 'white' }} />
          <Button onClick={handleToday} variant="outline" color={aqua} borderColor={aqua} _hover={{ bg: aquaHover, color: 'white' }}>HOJE</Button>
          <IconButton aria-label="Próximo" icon={<ChevronRightIcon />} onClick={handleNext} variant="outline" color={aqua} borderColor={aqua} _hover={{ bg: aquaHover, color: 'white' }} />
        </HStack>

        <Box position="absolute" left="50%" transform="translateX(-50%)">
          <Button variant="ghost" onClick={() => window.location.href = "/"} p={0} _hover={{ bg: "transparent", transform: "scale(1.05)" }} title="Voltar para o início" aria-label="Voltar para o início">
            <Image src="/Icon-AgendaBot.svg" alt="AgendaBot" boxSize="40px" objectFit="contain" />
          </Button>
        </Box>

        <Box width="120px" />
      </Box>

      <Box px={6} py={4} textAlign="center">
        <Menu>
          <MenuButton as={Button} leftIcon={<CalendarIcon />} rightIcon={<ChevronDownIcon />} bg={aqua} _hover={{ bg: aquaHover }} _active={{ bg: aquaActive }} color="white">
            {moment(currentDate).format('MMMM YYYY')}
          </MenuButton>
          <MenuList>
            <MenuItem isDisabled>Seleção de período personalizada (em breve)</MenuItem>
          </MenuList>
        </Menu>
      </Box>

      {/* Calendário */}
      <Box px={6}>
        <style>
          {`
            .rbc-calendar { background-color: ${cardBg}; color: ${textColor}; border-radius: 8px; padding: 10px; height: 80vh; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
            .rbc-today { background-color: ${todayColor}; }
            .rbc-event { background-color: ${aqua}; color: white; border-radius: 4px; padding: 2px 5px; border: none; }
            .rbc-header { border-bottom: 1px solid ${borderColor}; padding: 8px 0; color: ${textColor}; }
            .rbc-time-gutter { border-right: 1px solid ${borderColor}; color: ${textColor}; }
            .rbc-off-range { background-color: transparent; color: ${offRangeText} !important; }
            .rbc-off-range-bg { background: ${offRangeBg}; }
            .rbc-time-content { border-top: 1px solid ${borderColor}; }
            .rbc-time-view { border: 1px solid ${borderColor}; }
            .rbc-month-view { border: 1px solid ${borderColor}; }
            .rbc-agenda-view table.rbc-agenda-table { border: 1px solid ${borderColor}; }
            .rbc-agenda-view table.rbc-agenda-table tbody > tr > td { border-bottom: 1px solid ${borderColor}; }
            .rbc-month-row { border-bottom: 1px solid ${borderColor}; }
            .rbc-month-header { border-bottom: 1px solid ${borderColor}; }
            .rbc-day-bg + .rbc-day-bg { border-left: 1px solid ${borderColor}; }
            .rbc-date-cell { color: ${textColor}; }
            .rbc-off-range .rbc-date-cell { color: ${offRangeText} !important; }
            .rbc-toolbar { display: none; }
          `}
        </style>
        <Calendar
          localizer={localizer}
          date={currentDate}
          onNavigate={(date) => setCurrentDate(date)}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: '80vh' }}
          components={{
            toolbar: CustomToolbar
          }}
          eventPropGetter={() => ({
            style: {
              backgroundColor: aqua,
              color: 'white',
              borderRadius: '4px',
              padding: '2px 5px',
              border: 'none'
            },
          })}
          messages={messages}
        />
      </Box>
    </Box>
  );
};

export default MyCalendar;
