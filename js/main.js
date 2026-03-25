$(document).ready(function () {
  //////////////////////////////////////////////////////////////////////

  let scrollTimeout;
  window.addEventListener("scroll", function () {
    if (!scrollTimeout) {
      scrollTimeout = setTimeout(function () {
        scrollTimeout = null;

        // Анимация шапки
        const header = document.querySelector(".header");
        const scrollTop =
          window.pageYOffset || document.documentElement.scrollTop;
        header.classList.toggle("scrolled", scrollTop > 500);

        // Анимация элементов
        animOnScroll();
      }, 16);
    }
  });

  //////////////////////////////////////////////////////////////////////

  function calcScroll() {
    let div = document.createElement("div");

    div.style.width = "50px";
    div.style.height = "50px";
    div.style.overflowY = "scroll";
    div.style.visibility = "hidden";
    div.style.position = "absolute";
    div.style.top = "-9999px";

    document.body.appendChild(div);
    let scrollWidth = div.offsetWidth - div.clientWidth;
    div.remove();

    return scrollWidth;
  }

  //////////////////////////////////////////////////////////////////////////////////////////////
  ///

  let coockeBtn = document.querySelector(".coocke-btn");
  let modalCoocke = document.querySelector("#modalcoocke");

  if (coockeBtn) {
    coockeBtn.addEventListener("click", function () {
      modalCoocke.style.display = "none";
    });
  }

  let formAll = document.querySelectorAll(".sectionForm");

  formAll.forEach((el) => {
    let formBtn = el.querySelector(".btn");
    let formCheckbox = el.querySelector("input[type=checkbox]");
    ///let formBottom =  el.querySelector(".form-info__bottom");
    let formAllert = el.querySelector(".form-allert");
    let formLabel = el.querySelector(".form-bottom");

    formBtn.addEventListener("click", function () {
      if (formCheckbox.checked) {
      } else {
        //formBottom.classList.add('error');
        formAllert.classList.add("error");
        formLabel.classList.add("error");
      }
    });

    if (formCheckbox) {
      formCheckbox.addEventListener("click", function () {
        if (formCheckbox.checked) {
          //formBottom.classList.remove('error');
          formAllert.classList.remove("error");
          formLabel.classList.remove("error");
        }
      });
    }
  });

  let AllInputs = document.querySelectorAll("input");
  let AllFormBottom = document.querySelectorAll(".form-bottom");
  let AllFormAllert = document.querySelectorAll(".form-allert");
  let AllFormChek = document.querySelectorAll("input[type=checkbox]");

  $('[data-fancybox=""]').fancybox({

     
    beforeClose: function () {
      AllInputs.forEach((el) => {
        el.classList.remove("error");
      });

      AllFormBottom.forEach((el) => {
        el.classList.remove("error"); 
      });

      AllFormAllert.forEach((el) => {
        el.classList.remove("error");
      });

      AllFormChek.forEach((el) => {
        el.checked = false;
      });

      
      AllFormChek.forEach(el => {
        el.checked = false; 
      });

      
      AllInputs.forEach(el => {
        if (el.type !== 'checkbox' && el.type !== 'radio' && el.type !== 'submit' && el.type !== 'button') {
          el.value = '';
        }
      });
    },
  });

  // // валидация ============================

  $("input[name=phone]").inputmask({
    mask: "+7 (999) 999-99-99",
    showMaskOnHover: false,
    oncomplete: function () {
      var value = $(this).val();
      //   $(this).val(value.replace(/(\+)(\s|)(8)/g, "$1$1" + 7))
    },
  });

  $.validator.addMethod("phone", function (value) {
    return (
      /\+\d{1} \([9]\d{2}\) \d{3} \d{4}/.test(value) &&
      !/(\d)\1{4,}/.test(value.replace(/[^\d]/g, ""))
    );
  });

  $.validator.addMethod("email", function (value) {
    return /^[a-zA-Z0-9_.%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/.test(value);
  });

  jQuery.validator.addMethod("NumberMap", function (value, element) {
    let x = 0;
    let duplicatedArray = [...value];
    let results = [];
    let newArr = [];

    duplicatedArray.forEach((el) => {
      if (el !== "-" && el !== "(" && el !== ")" && el !== "+" && el !== " ") {
        newArr.push(el);
      }
    });

    for (let i = 0; i < newArr.length - 1; i++) {
      if (x < 7) {
        if (newArr[i + 1] == newArr[i]) {
          results.push(newArr[i]);
          x++;
        } else {
          x = 0;
        }
      } else {
        return false;
      }
    }

    return true;
  });

  const inputField = document.querySelectorAll("input[name=name]");

  // inputField.forEach((el) => {
  //   el.addEventListener("keypress", function (event) {
  //     let forbiddenCharacters = [
  //       "!",
  //       "@",
  //       "#",
  //       "$",
  //       "%",
  //       "1",
  //       "2",
  //       "3",
  //       "4",
  //       "5",
  //       "6",
  //       "7",
  //       "8",
  //       "9",
  //       "?",
  //       "&",
  //       "`",
  //       "^",
  //       "'",
  //       '"',
  //       ":",
  //       ";",
  //       "-",
  //       "=",
  //       "+",
  //       "-",
  //       "*",
  //       "0",
  //     ];

  //     let inputValue = event.target.value;
  //     let inputChar = String.fromCharCode(event.keyCode);

  //     if (forbiddenCharacters.includes(inputChar)) {
  //       event.preventDefault();
  //     }
  //   });

  //   inputField.forEach((el) => {
  //     el.addEventListener("keypress", function (event) {
  //       let prevVal = "";

  //       el.addEventListener("beforeinput", (e) => {
  //         prevVal = el.value;
  //       });

  //       // el.addEventListener('input', (e) => {
  //       //   if (!/^(|[a-zA-Zа-яА-Я][a-zA-Zа-яА-Я\s]*)$/.test(el.value)) {
  //       //     el.value = prevVal;
  //       //   }

  //       // });
  //     });
  //   });
  // });

  $(".sectionForm").each(function () {
    $(this).validate({
      onfocusout: false, // отключаем валидацию при потере фокуса
      onkeyup: false, 
      rules: {
        name: {
          required: true,
          //customName: true,
        },
        phone: {
          required: true,
          phone: true,
          NumberMap: true,
        },
        email: {
          required: true,
          email: true,
        },
        town: {
          required: true,
        },
      },
    });
  });

  // // //---------------ANIMATION============================
  const animItems = document.querySelectorAll("._anim-items");

  if (animItems.length > 0) {
    window.addEventListener("scroll", animOnScroll);
    function animOnScroll(params) {
      for (let index = 0; index < animItems.length; index++) {
        const animItem = animItems[index];
        const animItemHeight = animItem.offsetHeight;
        const animItemOffset = offset(animItem).top;
        const animStart = 4;

        let animItemPoint = window.innerHeight - animItemHeight / animStart;
        if (animItemHeight > window.innerHeight) {
          animItemPoint = window.innerHeight - window.innerHeight / animStart;
        }

        if (
          pageYOffset > animItemOffset - animItemPoint &&
          pageYOffset < animItemOffset + animItemHeight
        ) {
          animItem.classList.add("_active");
        } else {
          if (!animItem.classList.contains("_no-anim")) {
            animItem.classList.remove("_active");
          }
        }
      }
    }
    animOnScroll();
  }
  function offset(el) {
    const rect = el.getBoundingClientRect(),
      scrollLeft = window.pageXOffset || document.documentElement.scrollLeft,
      scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    return { top: rect.top + scrollTop, left: rect.left + scrollLeft };
  }

  // //---------------STOP ANIMATION============================

  let yearLend = document.querySelector(".year");
  var date = new Date();

  yearLend.innerHTML = date.getFullYear() + " ";

  let overflowHidden = document.querySelectorAll(".wrap-slider");
  setTimeout(function () {
    overflowHidden.forEach((el) => {
      el.classList.add("overflow");
    });
    // overflowHidden.classList.add('overflow');
  }, 500);

  //Modal buttons
  $("a[data-fancybox]").click(function () {
    var title = $(this).attr("title");
    $("#modalTitle2").val(title);

    var btntext = $(this).data("bttitle");
    $("#send-check").text(btntext);

    $("#modalsubmit2").val(title);
    $("#modalTitle").text(title);

    if (title != undefined) {
      $("#modaltitle").text(title);
      $("#modaltitle2").val(title);
      $("#modalsubmit2").val(btntext);
    }

    if (btntext != undefined) {
      $("#modalsubmit").text(btntext);
      $("#modaltitle2").val(title);
      $("#modalsubmit2").val(btntext);
    }
  });

  //videos on mobile

  //////////////////////////////////////////////////////////////////////////////////////////////
  ///

  // $("[data-fancybox]").fancybox({
  //   // Простые настройки для мобильных
  //   mobile: {
  //     clickContent: "close",
  //   },

  //   onInit: function (instance) {
  //     // При инициализации определяем мобильное устройство
  //     instance.isMobile = window.innerWidth < 768;
  //   },

  //   beforeShow: function (instance, current) {
  //     if (instance.isMobile) {
  //       // На мобильных - растягиваем на весь экран
  //       instance.current.opts.width = "100%";
  //       instance.current.opts.height = "100%";
  //       instance.current.opts.autoSize = false;
  //       instance.current.opts.fitToView = false;
  //     }
  //   },

  //   afterShow: function (instance, current) {
  //     // Принудительно обновляем размеры после показа
  //     if (instance.isMobile) {
  //       setTimeout(function () {
  //         instance.update();

  //         // Растягиваем все видео и iframe
  //         var $content = current.$content;
  //         $content.find("video, iframe").css({
  //           width: "100%",
  //           height: "100%",
  //           "max-width": "100vw",
  //           "max-height": "100vh",
  //         });
  //       }, 100);
  //     }
  //   },
  // });
  //////////////////////////////////////////////////////////////////////////////////////////////
  ///
  const swiper = new Swiper(".seven-slider", {
    direction: "horizontal",
    //loop: true,
    slidesPerView: 3,
    spaceBetween: 20,
    speed: 500,
    rewind: true,
    // autoplay: {
    //   delay: 3000,
    //   disableOnInteraction: false,
    // },
    pagination: {
      el: ".seven-slider .swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".seven-slider .swiper-button-next",
      prevEl: ".seven-slider .swiper-button-prev",
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 10,
      },
      640: {
        slidesPerView: 2,
        spaceBetween: 15,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1280: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
    },
  });
  //////////////////////////////////////////////////////////////////////////////////////////////
  ///

  const eightSwiper = new Swiper(".eight-slider", {
    // Основные параметры
    direction: "horizontal",
    //loop: true,
    speed: 500,
    rewind: true,
    // autoplay: {
    //   delay: 3000,
    //   disableOnInteraction: false,
    // },
    pagination: {
      el: ".eight-slider .swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".eight-slider .swiper-button-next",
      prevEl: ".eight-slider .swiper-button-prev",
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        spaceBetween: 10,
      },
      640: {
        slidesPerView: 2,
        spaceBetween: 15,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1280: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
    },
  });

  //////////////////////////////////////////////////////////////////////////////////////////////
  ///

  // const slider = document.querySelector(".six-slider");
  // const sliderWrapper = document.querySelector(".six-slider-wrapper");

  // if (!slider || !sliderWrapper) return;

  // let isScrolling = false;
  // let isSliderActive = false;
  // let lastScrollDirection = "down";
  // let swiperInstance = null;
  // let isDesktopMode = window.innerWidth > 800;

  // // Функция для инициализации Swiper
  // function initSwiper() {
  //   if (swiperInstance) return;

  //   console.log("Инициализация Swiper");

  //   // Добавляем класс swiper к основному слайдеру
  //   slider.classList.add("swiper");

  //   swiperInstance = new Swiper(".six-slider", {
  //     // slidesPerView: "auto",
  //     // spaceBetween: 20,
  //     // freeMode: true,
  //     // mousewheel: {
  //     //   forceToAxis: true,
  //     // },
  //     // grabCursor: true,
  //     // resistance: true,
  //     // resistanceRatio: 0,
  //     // slidesOffsetAfter: 20, // добавляем здесь значение по умолчанию
  //     pagination: {
  //       el: ".six-slider .swiper-pagination",
  //       clickable: true,
  //     },
  //     breakpoints: {
  //       320: {
  //         spaceBetween: 20,
  //         slidesPerView: 1,
  //         //slidesOffsetAfter: 20,
  //       },
  //       480: {
  //         spaceBetween: 20,
  //         slidesPerView: 1,
  //         //slidesOffsetAfter: 30,
  //       },
  //       640: {
  //         spaceBetween: 20,
  //         slidesPerView: 1.5,
  //         // slidesOffsetAfter: 40,
  //       },
  //     },
  //   });
  // }

  // // Функция для уничтожения Swiper
  // function destroySwiper() {
  //   if (swiperInstance) {
  //     console.log("Уничтожение Swiper");
  //     swiperInstance.destroy(true, true);
  //     swiperInstance = null;

  //     // Убираем класс swiper
  //     slider.classList.remove("swiper");
  //   }
  // }

  // // Функция для расчета ширины wrapper (только для десктопа)
  // function calculateSliderWidth() {
  //   if (window.innerWidth <= 800) return;

  //   const slides = document.querySelectorAll(".six-slide");
  //   if (slides.length === 0) return;

  //   const gap = 145;
  //   let totalWidth = 0;

  //   slides.forEach((slide, index) => {
  //     const slideWidth = slide.offsetWidth;
  //     totalWidth += slideWidth;

  //     if (index < slides.length - 1) {
  //       totalWidth += gap;
  //     }
  //   });

  //   totalWidth += 200;
  //   sliderWrapper.style.width = `${totalWidth}px`;
  // }

  // // Обработчики событий для кастомного скролла
  // function handleWheel(e) {
  //   if (!isSliderActive || isScrolling || window.innerWidth <= 800) return;

  //   const sliderRect = slider.getBoundingClientRect();
  //   const isInViewport =
  //     sliderRect.top < window.innerHeight && sliderRect.bottom > 100;

  //   if (!isInViewport) {
  //     isSliderActive = false;
  //     document.body.style.overflow = "";
  //     return;
  //   }

  //   e.preventDefault();

  //   const maxScrollLeft = sliderWrapper.scrollWidth - slider.clientWidth;
  //   const currentScrollLeft = slider.scrollLeft;

  //   if (
  //     (currentScrollLeft >= maxScrollLeft && e.deltaY > 0) ||
  //     (currentScrollLeft <= 0 && e.deltaY < 0)
  //   ) {
  //     isSliderActive = false;
  //     document.body.style.overflow = "";
  //     return;
  //   }

  //   slider.scrollLeft += e.deltaY * 2;

  //   isScrolling = true;
  //   setTimeout(() => {
  //     isScrolling = false;
  //   }, 50);
  // }

  // function handleIntersection(entries) {
  //   if (window.innerWidth <= 800) return;

  //   entries.forEach((entry) => {
  //     if (entry.isIntersecting) {
  //       isSliderActive = true;
  //       document.body.style.overflow = "hidden";

  //       if (lastScrollDirection === "up") {
  //         setTimeout(() => {
  //           slider.scrollLeft = slider.scrollWidth;
  //         }, 100);
  //       }
  //     } else {
  //       isSliderActive = false;
  //       document.body.style.overflow = "";
  //     }
  //   });
  // }

  // function handleWindowScroll() {
  //   if (window.innerWidth <= 800) return;

  //   if (!window.lastScrollY) {
  //     window.lastScrollY = window.scrollY;
  //     return;
  //   }

  //   if (window.scrollY > window.lastScrollY) {
  //     lastScrollDirection = "down";
  //   } else {
  //     lastScrollDirection = "up";
  //   }

  //   window.lastScrollY = window.scrollY;
  // }

  // function handleTouchStart(e) {
  //   if (!isSliderActive || window.innerWidth <= 800) return;
  //   window.startX = e.touches[0].clientX;
  //   window.startY = e.touches[0].clientY;
  // }

  // function handleTouchMove(e) {
  //   if (!isSliderActive || window.innerWidth <= 800) return;

  //   e.preventDefault();
  //   const touch = e.touches[0];
  //   const walkX = window.startX - touch.clientX;

  //   slider.scrollLeft += walkX;
  //   window.startX = touch.clientX;
  // }

  // // Функция для инициализации кастомного скролла
  // function initCustomScroll() {
  //   if (window.innerWidth <= 800) return;

  //   console.log("Инициализация кастомного скролла");

  //   // Добавляем обработчики
  //   window.addEventListener("wheel", handleWheel, { passive: false });
  //   window.addEventListener("scroll", handleWindowScroll);
  //   slider.addEventListener("touchstart", handleTouchStart);
  //   slider.addEventListener("touchmove", handleTouchMove);

  //   // Intersection Observer
  //   const observer = new IntersectionObserver(handleIntersection, {
  //     threshold: 0.3,
  //     rootMargin: "0px 0px -50px 0px",
  //   });
  //   observer.observe(slider);

  //   // Сохраняем для последующего удаления
  //   window.sliderObserver = observer;
  //   window.sliderEventHandlers = {
  //     wheel: handleWheel,
  //     scroll: handleWindowScroll,
  //     touchstart: handleTouchStart,
  //     touchmove: handleTouchMove,
  //   };

  //   // Рассчитываем ширину
  //   calculateSliderWidth();
  // }

  // // Функция для удаления кастомного скролла
  // function destroyCustomScroll() {
  //   console.log("Удаление кастомного скролла");

  //   if (window.sliderObserver) {
  //     window.sliderObserver.disconnect();
  //     window.sliderObserver = null;
  //   }

  //   if (window.sliderEventHandlers) {
  //     window.removeEventListener("wheel", window.sliderEventHandlers.wheel);
  //     window.removeEventListener("scroll", window.sliderEventHandlers.scroll);
  //     slider.removeEventListener(
  //       "touchstart",
  //       window.sliderEventHandlers.touchstart
  //     );
  //     slider.removeEventListener(
  //       "touchmove",
  //       window.sliderEventHandlers.touchmove
  //     );
  //     window.sliderEventHandlers = null;
  //   }

  //   // Сбрасываем стили
  //   document.body.style.overflow = "";
  //   isSliderActive = false;

  //   // Сбрасываем ширину wrapper
  //   sliderWrapper.style.width = "";
  // }

  // // Функция инициализации соответствующего режима
  // function initCurrentMode() {
  //   if (isDesktopMode) {
  //     console.log("Инициализация десктопного режима");
  //     initCustomScroll();
  //   } else {
  //     console.log("Инициализация мобильного режима");
  //     initSwiper();
  //   }
  // }

  // // Функция проверки и переключения режимов
  // function checkScreenSize() {
  //   const nowDesktopMode = window.innerWidth > 800;

  //   // Если режим не изменился, ничего не делаем
  //   if (nowDesktopMode === isDesktopMode) return;

  //   console.log(
  //     `Переключение режима: ${isDesktopMode ? "десктоп" : "мобильный"} -> ${
  //       nowDesktopMode ? "десктоп" : "мобильный"
  //     }`
  //   );

  //   // Удаляем предыдущий режим
  //   if (isDesktopMode) {
  //     destroyCustomScroll();
  //   } else {
  //     destroySwiper();
  //   }

  //   // Обновляем флаг
  //   isDesktopMode = nowDesktopMode;

  //   // Инициализируем новый режим
  //   initCurrentMode();
  // }

  // // Инициализация при загрузке
  // initCurrentMode();

  // // Обновляем при изменении размера окна
  // let resizeTimeout;
  // window.addEventListener("resize", function () {
  //   clearTimeout(resizeTimeout);
  //   resizeTimeout = setTimeout(checkScreenSize, 250);
  // });

  // // Обновляем ширину при изменении размера окна (только для десктопа)
  // window.addEventListener("resize", function () {
  //   if (isDesktopMode) {
  //     calculateSliderWidth();
  //   }
  // });

  // // 1. Упрощенная версия для проверки
  //   const Sixswiper = new Swiper(".six-slider", {
  //     mousewheel: true, // просто true
  //     slidesPerView: 1,
  //     spaceBetween: 15,
  //   });

  //   // 2. Проверьте в консоли
  //   console.log('Swiper instance:', Sixswiper);
  //   console.log('Mousewheel enabled:', Sixswiper.params.mousewheel.enabled);

  // const Sixswiper = new Swiper(".six-slider", {
  //   direction: "horizontal",
  //   // loop: true,
  //   mousewheel: {
  //     enabled: true,
  //     //forceToAxis: true,
  //     sensitivity: 0.7, // чуть меньше чувствительность
  //     releaseOnEdges: true, // отпускать на краях
  //     invert: false,
  //     eventsTarget: "container",
  //     thresholdDelta: 30, // минимальная дельта для срабатывания
  //   },

  //   freeMode: false, // ← выключаем свободный режим

  //   speed: 800,
  //   slidesPerView: 1,
  //   spaceBetween: 15,
  //   // freeMode: {
  //   //   //enabled: true,
  //   //   //momentum: true, // инерция после отпускания
  //   //   //momentumRatio: 1, // сила инерции
  //   //   minimumVelocity: 0.02, // минимальная скорость
  //   // },

  //   scrollbar: {
  //     el: ".swiper-scrollbar",
  //     draggable: true, // можно перетаскивать ползунок
  //     hide: false, // не скрывать полосу
  //     snapOnRelease: true, // притягивать к слайдам при отпускании
  //     dragSize: "auto", // размер ползунка
  //   },

  //   grabCursor: true,
  //   resistance: true, // сопротивление на краях
  //   resistanceRatio: 0.85,

  //   breakpoints: {
  //     640: {
  //       slidesPerView: 1.5, // можно использовать дробные значения
  //       spaceBetween: 20,
  //     },
  //     768: {
  //       slidesPerView: 2,
  //       spaceBetween: 20,
  //     },
  //     1024: {
  //       slidesPerView: 2.4,
  //       spaceBetween: 130,
  //     },
  //   },
  // });

  const car = document.querySelector(".four-animation-car");
  const parentBlock = document.querySelector(".four-list");

  if (car) {
    function updateCarPosition() {
      const parentRect = parentBlock.getBoundingClientRect();
      const parentTop = parentRect.top;
      const parentHeight = parentRect.height;
      const carHeight = car.offsetHeight;

      const viewportHeight = window.innerHeight;
      const parentBottom = parentTop + parentHeight;

      if (parentTop < viewportHeight && parentBottom > 0) {
        let progress =
          1 -
          (parentBottom - carHeight) /
            (parentHeight - carHeight + viewportHeight);

        // Ограничиваем прогресс от 0 до 1
        progress = Math.max(0, Math.min(1, progress));

        // Вычисляем новую позицию машины
        const maxTop = parentHeight - carHeight;
        const newTop = progress * maxTop;

        car.style.top = newTop + "px";
        car.style.position = "absolute";
      }
    }
  }

  // Обновляем позицию при скролле
  window.addEventListener("scroll", updateCarPosition);
  window.addEventListener("resize", updateCarPosition);

  // Инициализация при загрузке
  updateCarPosition();

  const Sixswiper = new Swiper(".six-slider", {
    direction: "horizontal",
    mousewheel: {
      enabled: true,
      sensitivity: 0.7,
      releaseOnEdges: true, // важно: отпускать на краях
      invert: false,
      eventsTarget: "container",
      thresholdDelta: 30,
    },

    // Добавьте touch конфигурацию
    touch: {
      releaseOnEdges: true, // отпускать тач-события на краях
    },

    freeMode: false,
    speed: 600,
    slidesPerView: 1,
    spaceBetween: 15,

    scrollbar: {
      el: ".swiper-scrollbar",
      draggable: true,
      hide: false,
      snapOnRelease: true,
      dragSize: "auto",
    },

    grabCursor: true,
    resistance: true,
    resistanceRatio: 0.85,

    breakpoints: {
      640: {
        slidesPerView: 1.5,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 20,
      },
      1024: {
        slidesPerView: 2.4,
        spaceBetween: 130,
      },
    },

    // События для отслеживания достижения границ
    on: {
      reachBeginning: function () {
        Sixswiper.isAtEdge = "beginning";
      },
      reachEnd: function () {
        Sixswiper.isAtEdge = "end";
      },
      fromEdge: function () {
        Sixswiper.isAtEdge = false;
      },
    },
  });

  // Блокировка скролла страницы
  const sliderContainer = document.querySelector(".six-slider");
  let isMouseOverSlider = false;
  let touchStartY = 0;

  // При входе курсора в слайдер
  sliderContainer.addEventListener("mouseenter", () => {
    isMouseOverSlider = true;
    calcScroll();
    let body = (document.querySelector("body").style.overflow = "hidden");
  });

  // При выходе курсора из слайдера
  sliderContainer.addEventListener("mouseleave", () => {
    isMouseOverSlider = false;
    let body = (document.querySelector("body").style.overflow = "visible");
  });

  // Основной обработчик колеса мыши
  sliderContainer.addEventListener(
    "wheel",
    (e) => {
      if (!isMouseOverSlider) return;

      // Определяем направление прокрутки
      const isScrollingDown = e.deltaY > 0;
      const isScrollingUp = e.deltaY < 0;

      // Проверяем границы слайдера
      if (
        (Sixswiper.isBeginning && isScrollingUp) ||
        (Sixswiper.isEnd && isScrollingDown)
      ) {
        let body = (document.querySelector("body").style.overflow = "visible");
        return;
      }

      // Иначе блокируем скролл страницы и позволяем скроллить слайдер
      e.preventDefault();
    },
    { passive: false }
  );

  // Для тач-устройств с учетом границ
  sliderContainer.addEventListener("touchstart", (e) => {
    touchStartY = e.touches[0].clientY;
    isMouseOverSlider = true;
  });

  sliderContainer.addEventListener(
    "touchmove",
    (e) => {
      if (!isMouseOverSlider) return;

      const touchY = e.touches[0].clientY;
      const deltaY = touchY - touchStartY;
      const isScrollingDown = deltaY < 0;
      const isScrollingUp = deltaY > 0;

      // Проверяем границы слайдера
      if (
        (Sixswiper.isBeginning && isScrollingUp) ||
        (Sixswiper.isEnd && isScrollingDown)
      ) {
        // Достигли границы - разрешаем скролл страницы
        return;
      }

      // Если движение преимущественно горизонтальное - блокируем вертикальный скролл
      const touchX = e.touches[0].clientX;
      const startX = e.touches[0].screenX - e.touches[0].movementX;
      const deltaX = Math.abs(touchX - startX);

      // Если горизонтальное движение больше вертикального, блокируем скролл страницы
      if (deltaX > Math.abs(deltaY)) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  sliderContainer.addEventListener("touchend", () => {
    isMouseOverSlider = false;
  });

  //================================================================
//   if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
//   // Перехватываем открытие модалки
//   $('[data-fancybox]').on('afterShow.fb', function() {
//     // Находим контейнер модалки (Fancybox v4+)
//     const $wrap = $('.fancybox-wrap, .fancybox-container');
    
//     // Убираем transform — позиционируем через top/left
//     $wrap.css({
//       transform: 'none !important',
//       top: '50%',
//       left: '50%',
//       transform: 'translate(-50%, -50%)', // ← это можно использовать, НО — осторожно!
//     });

//     // Альтернатива (надёжнее): использовать position: fixed + margin
//     $wrap.css({
//       position: 'fixed',
//       top: '50%',
//       left: '50%',
//       transform: 'translate(-50%, -50%)',
//       willChange: 'unset',
//       backfaceVisibility: 'visible',
//     });

//     // ИЛИ — полный отказ от transform:
//     $wrap.css({
//       position: 'fixed',
//       top: '20%',   // отступ от верха
//       left: '50%',
//       marginLeft: '-50vw', // если ширина 100vw
//       transform: 'none',
//       width: '90%',
//       maxWidth: '500px',
//     });
//   });
// }


 
 


});
