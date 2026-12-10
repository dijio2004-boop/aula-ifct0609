#define _POSIX_C_SOURCE 200809L
#include <arpa/inet.h>
#include <errno.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/time.h>
#include <unistd.h>

enum { PUERTO = 5050, MAX_LINEA = 48 };

static int enviar(int fd, const char *mensaje)
{
    size_t pendientes = strlen(mensaje);
    while (pendientes > 0) {
        ssize_t enviados = send(fd, mensaje, pendientes, 0);
        if (enviados < 0 && errno == EINTR)
            continue;
        if (enviados <= 0)
            return -1;
        mensaje += enviados;
        pendientes -= (size_t)enviados;
    }
    return 0;
}

/* Devuelve 1 al completar la línea, 0 en EOF o error y -1
   cuando la entrada supera el límite o contiene un byte nulo. */
static int leer_linea(int fd, char linea[MAX_LINEA + 1])
{
    size_t usados = 0;
    for (;;) {
        char byte;
        ssize_t recibidos = recv(fd, &byte, 1, 0);
        if (recibidos < 0 && errno == EINTR)
            continue;
        if (recibidos <= 0)
            return 0;
        if (byte == '\n') {
            linea[usados] = '\0';
            return 1;
        }
        if (usados == MAX_LINEA || byte == '\0')
            return -1;
        linea[usados++] = byte;
    }
}

static const char *consultar(const char *linea)
{
    if (strlen(linea) != 8 || strncmp(linea, "GET PC", 6) != 0 ||
        linea[6] < '0' || linea[6] > '9' ||
        linea[7] < '0' || linea[7] > '9')
        return "ERR FORMATO\n";
    if (strcmp(linea + 4, "PC01") == 0)
        return "OK 4\n";
    if (strcmp(linea + 4, "PC02") == 0)
        return "OK 8\n";
    if (strcmp(linea + 4, "PC03") == 0)
        return "OK DESCONOCIDA\n";
    return "ERR NO_EXISTE\n";
}

static void atender(int fd)
{
    char linea[MAX_LINEA + 1];
    struct timeval espera = {2, 0};
    if (setsockopt(fd, SOL_SOCKET, SO_RCVTIMEO, &espera,
                   sizeof espera) < 0) {
        perror("setsockopt");
        return;
    }
    int estado = leer_linea(fd, linea);
    if (estado == 0)
        return;
    const char *respuesta = estado == 1 ? consultar(linea) : "ERR FORMATO\n";
    if (enviar(fd, respuesta) < 0)
        perror("send");
}

static int servir(int fd, const struct sockaddr_in *direccion)
{
    int reutilizar = 1;
    if (setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &reutilizar,
                   sizeof reutilizar) < 0 ||
        bind(fd, (const struct sockaddr *)direccion, sizeof *direccion) < 0 ||
        listen(fd, 8) < 0) {
        perror("preparar escucha");
        return EXIT_FAILURE;
    }
    puts("Escuchando en 127.0.0.1:5050");
    for (;;) {
        int cliente = accept(fd, NULL, NULL);
        if (cliente < 0 && errno == EINTR)
            continue;
        if (cliente < 0) {
            perror("accept");
            return EXIT_FAILURE;
        }
        atender(cliente);
        close(cliente);
    }
}

static int pedir(int fd, const struct sockaddr_in *direccion,
                 const char *peticion)
{
    char linea[MAX_LINEA + 1];
    if (connect(fd, (const struct sockaddr *)direccion, sizeof *direccion) < 0 ||
        enviar(fd, peticion) < 0 || enviar(fd, "\n") < 0) {
        perror("consulta");
        return EXIT_FAILURE;
    }
    if (leer_linea(fd, linea) != 1) {
        fputs("Respuesta incompleta.\n", stderr);
        return EXIT_FAILURE;
    }
    puts(linea);
    return EXIT_SUCCESS;
}

int main(int argc, char **argv)
{
    int servidor = argc == 2 && strcmp(argv[1], "servidor") == 0;
    int cliente = argc == 3 && strcmp(argv[1], "cliente") == 0;
    if (!servidor && !cliente) {
        fputs("Uso: inventario servidor | inventario cliente 'GET PC02'\n", stderr);
        return EXIT_FAILURE;
    }
    if (signal(SIGPIPE, SIG_IGN) == SIG_ERR) {
        perror("signal");
        return EXIT_FAILURE;
    }
    struct sockaddr_in direccion = {0};
    direccion.sin_family = AF_INET;
    direccion.sin_port = htons(PUERTO);
    direccion.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    int fd = socket(AF_INET, SOCK_STREAM, 0);
    if (fd < 0) {
        perror("socket");
        return EXIT_FAILURE;
    }
    int estado = servidor ? servir(fd, &direccion) : pedir(fd, &direccion, argv[2]);
    close(fd);
    return estado;
}
